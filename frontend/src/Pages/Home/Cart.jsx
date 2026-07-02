import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import NavbarBottom from "../../Components/NavbarBottom";
import { CartSkeleton } from "../../Components/Loader";

const Cart = () => {
  const { fetchCartCount } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const storedToken = localStorage.getItem("token") || token;
    if (storedToken) {
      fetchCart(storedToken);
    } else {
      setLoading(false);
    }
  }, [token]);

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
      console.error("Cart Fetch Error:", error);
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 1) return;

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
      fetchCartCount();
    } catch (error) {
      console.error("Update Error:", error);
      fetchCart(localStorage.getItem("token") || token);
    }
  };

  const removeItem = async (productId) => {
    if (!window.confirm("Remove this item?")) return;

    // Optimistic UI update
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
      fetchCartCount();
    } catch (error) {
      console.error("Remove Error:", error);
      fetchCart(localStorage.getItem("token") || token);
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 font-sans pb-20 pt-10 lg:pt-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
        <CartSkeleton />
      </div>
    );

  if (!token && !localStorage.getItem("token")) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
        <ShoppingBag size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 mb-6">Please login to view your cart</p>
        <Link
          to="/login"
          className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors"
        >
          Login Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* <NavbarBottom /> */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-40">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-6">
              Looks like you haven't added anything yet.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-black font-bold border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-all"
            >
              Continue Shopping <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
            <section className="lg:col-span-7">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <ul className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <li
                      key={item.productId}
                      className="p-6 flex sm:items-center"
                    >
                      <div className="flex-shrink-0 w-24 h-24 border border-gray-100 rounded-xl overflow-hidden bg-gray-50 p-2">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </div>

                      <div className="ml-4 flex-1 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            <Link
                              to={`/products/${item.productId}`}
                              className="hover:text-gray-600 transition-colors"
                            >
                              {item.title}
                            </Link>
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            Variant: Standard
                          </p>
                          <p className="mt-1 text-sm font-medium text-gray-900">
                            ₹{item.price.toLocaleString()}
                          </p>
                        </div>

                        <div className="mt-4 sm:mt-0 flex items-center justify-between sm:flex-col sm:items-end gap-4">
                          <div className="flex items-center border border-gray-200 rounded-lg">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity,
                                  -1,
                                )
                              }
                              className="p-2 hover:bg-gray-50 transition-colors disabled:opacity-50"
                              disabled={item.quantity <= 1}
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity, 1)
                              }
                              className="p-2 hover:bg-gray-50 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.productId)}
                            className="text-sm text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="lg:col-span-5 mt-8 lg:mt-0">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-gray-600">Subtotal</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      ₹{subtotal.toLocaleString()}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-gray-600">Shipping Estimate</dt>
                    <dd className="text-sm font-medium text-green-600">Free</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <dt className="text-base font-bold text-gray-900">
                      Order Total
                    </dt>
                    <dd className="text-xl font-bold text-gray-900">
                      ₹{subtotal.toLocaleString()}
                    </dd>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/checkout"
                    className="w-full bg-black text-white hover:bg-gray-800 flex items-center justify-center py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all gap-2 group"
                  >
                    Proceed to Checkout
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
