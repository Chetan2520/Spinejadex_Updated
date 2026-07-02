import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import {
  CreditCard,
  Truck,
  MapPin,
  ShieldCheck,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { CheckoutSkeleton } from "../../Components/Loader";

const Checkout = () => {
  const { token } = useAuth();
  const { fetchCartCount } = useCart();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  // Backend URL
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const storedToken = localStorage.getItem("token") || token;

    if (!storedToken) {
      toast.error("You must be logged in to checkout");
      navigate("/login");
      return;
    }

    fetchCart(storedToken);
  }, [token, navigate]);

  const fetchCart = async (authToken) => {
    try {
      const config = { headers: { Authorization: `Bearer ${authToken}` } };
      const res = await axios.get(`${API_URL}/cart`, config);
      if (Array.isArray(res.data)) {
        setCartItems(res.data);
      } else {
        setCartItems([]);
      }
      setLoading(false);
    } catch (error) {
      console.error("Cart Error:", error);
      setCartItems([]);
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 1) return; // Use delete button for removing

    // Optimistic UI update
    const updatedItems = cartItems.map((item) =>
      item.productId === productId ? { ...item, quantity: newQty } : item,
    );
    setCartItems(updatedItems);
    try {
      const storedToken = localStorage.getItem("token") || token;
      await axios.put(
        `${API_URL}/cart/update`,
        { productId, quantity: newQty },
        { headers: { Authorization: `Bearer ${storedToken}` } },
      );
      // Refresh global cart count
      fetchCartCount();
    } catch (error) {
      toast.error("Failed to update quantity");
      fetchCart(localStorage.getItem("token") || token); // Revert on error
    }
  };

  const removeItem = async (productId) => {
    if (!window.confirm("Remove this item?")) return;

    // Optimistic
    const updatedItems = cartItems.filter(
      (item) => item.productId !== productId,
    );
    setCartItems(updatedItems);

    try {
      const storedToken = localStorage.getItem("token") || token;
      await axios.post(
        `${API_URL}/cart/remove`,
        { productId },
        { headers: { Authorization: `Bearer ${storedToken}` } },
      );
      // Refresh global cart count
      fetchCartCount();
      toast.success("Item removed");
    } catch (error) {
      toast.error("Failed to remove item");
      fetchCart(localStorage.getItem("token") || token);
    }
  };

  // Safe Calculation
  const subtotal = Array.isArray(cartItems)
    ? cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
    : 0;
  const shipping = 0; // Free shipping for now
  const total = subtotal + shipping;

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return toast.error("Your cart is empty!");
    setPlacingOrder(true);

    const formData = new FormData(e.target);
    const shippingAddress = {
      address: formData.get("address"),
      city: formData.get("city"),
      postalCode: formData.get("postalCode"),
      country: formData.get("country"),
      phone: formData.get("phone"),
    };

    try {
      const storedToken = localStorage.getItem("token") || token;
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${storedToken}`,
        },
      };

      // 1. Load Razorpay SDK
      const res = await loadRazorpay();
      if (!res) {
        toast.error("Razorpay SDK failed to load. Are you online?");
        setPlacingOrder(false);
        return;
      }

      // 2. Create Order on Backend
      const amountToPay = total;

      const { data: orderData } = await axios.post(
        `${API_URL}/payment/create-order`,
        { amount: amountToPay },
        config,
      );

      // 3. Initialize Razorpay Options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Spine Jadex",
        description: "Transaction for Order",
        order_id: orderData.id,
        handler: async function (response) {
          // 4. Verify Payment on Success
          try {
            const verifyRes = await axios.post(
              `${API_URL}/payment/verify-payment`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              config,
            );

            if (verifyRes.data.success) {
              // 5. Create Actual Order in Database
              // NOTE: We save the REAL totals to the database, so the Order looks correct,
              // even if we only paid ₹1 for testing.
              const finalOrderData = {
                orderItems: cartItems.map((item) => ({
                  name: item.title || item.name || "Product",
                  qty: item.quantity,
                  image: item.image,
                  price: item.price,
                  product: item.productId || item._id,
                })),
                shippingAddress,
                paymentMethod: "Razorpay",
                paymentResult: {
                  id: response.razorpay_payment_id,
                  status: "success",
                  update_time: String(Date.now()),
                  email_address: "user@example.com",
                },
                itemsPrice: subtotal,
                taxPrice: 0,
                shippingPrice: shipping,
                totalPrice: total,
                isPaid: true,
                paidAt: Date.now(),
              };

              await axios.post(`${API_URL}/orders`, finalOrderData, config);

              toast.success("Payment Successful! Order Placed.");
              setTimeout(() => navigate("/"), 2500);
            } else {
              toast.error("Payment verification failed");
              setPlacingOrder(false);
            }
          } catch (err) {
            console.error("Payment Verification Error:", err);
            toast.error("Payment verification failed");
            setPlacingOrder(false);
          }
        },
        prefill: {
          name: formData.get("firstName") + " " + formData.get("lastName"),
          email: "user@example.com", // Ideally fetch from AuthContext or form
          contact: formData.get("phone"),
        },
        theme: {
          color: "#000000", // Black theme to match UI
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      paymentObject.on("payment.failed", function (response) {
        toast.error(response.error.description);
        setPlacingOrder(false);
      });
    } catch (error) {
      console.error("Order Creation Error:", error);
      toast.error(
        error.response?.data?.message || "Failed to initiate payment",
      );
      setPlacingOrder(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-[#f8f9fa] font-sans pb-20">
        <CheckoutSkeleton />
      </div>
    );
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-800 font-sans pb-20">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 lg:mt-32">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          {/* LEFT: SHIPPING FORM */}

          <section className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl shadow-gray-100 border border-gray-100">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="bg-black text-white p-2 rounded-full">
                  <MapPin size={20} />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    Shipping Information
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400">
                    Where should we create your oasis?
                  </p>
                </div>
              </div>

              <form
                id="checkout-form"
                onSubmit={handlePlaceOrder}
                className="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-2 sm:gap-y-6 sm:gap-x-6"
              >
                <div className="col-span-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="123 Wellness Blvd"
                  />
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="Mumbai"
                  />
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="400001"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-900 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                    placeholder="India"
                  />
                </div>
              </form>
            </div>
          </section>

          {/* RIGHT: ORDER SUMMARY */}
          <section className="lg:col-span-5 mt-8 lg:mt-0 mb-8 lg:mb-0">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl shadow-gray-200 border border-gray-100 lg:sticky lg:top-24">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6 flex items-center justify-between">
                Your Order
                <span className="text-xs sm:text-sm font-normal text-gray-500">
                  {cartItems.length} Items
                </span>
              </h2>

              <div className="space-y-6 max-h-[300px] sm:max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.length === 0 ? (
                  <p className="text-center text-gray-400 py-10">
                    Your cart looks a bit empty.
                  </p>
                ) : (
                  cartItems.map((item, index) => (
                    <div key={index} className="flex gap-3 sm:gap-4 group">
                      <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-2">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-gray-800 text-xs sm:text-sm leading-tight mb-1">
                            {item.title}
                          </h3>
                          <p className="text-[10px] sm:text-xs text-gray-400 font-medium">
                            Variant: Standard
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 sm:gap-3 bg-gray-100 rounded-lg p-1">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity,
                                  -1,
                                )
                              }
                              className="p-1 hover:bg-white rounded-md transition-all shadow-sm disabled:opacity-50"
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={10} className="sm:w-3 sm:h-3" />
                            </button>
                            <span className="text-xs font-bold w-3 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity, 1)
                              }
                              className="p-1 hover:bg-white rounded-md transition-all shadow-sm"
                            >
                              <Plus size={10} className="sm:w-3 sm:h-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-4">
                            <span className="font-bold text-xs sm:text-sm">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </span>
                            <button
                              onClick={() => removeItem(item.productId)}
                              className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={14} className="sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-dashed border-gray-200 mt-8 pt-6 space-y-3">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="pt-3 flex justify-between items-end">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-gray-900">
                      Total
                    </span>
                  </div>
                  <span className="text-2xl font-extrabold text-black">
                    ₹{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={cartItems.length === 0 || placingOrder}
                className="w-full mt-8 bg-black text-white hover:bg-gray-800 disabled:bg-gray-400 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group"
              >
                {placingOrder ? "Processing..." : "Pay & Confirm Order"}
                {!placingOrder && (
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                )}
              </button>

              <div className="mt-4 flex justify-center gap-2 text-gray-400 grayscale opacity-70">
                <CreditCard size={24} />
                {/* Add more payment icons here if needed */}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
