import React, { useState, useEffect } from "react";
import axios from "axios";
import { TableSkeleton } from "./Components/Loader";
import { useAuth } from "./context/AuthContext";

const AdminPanel = () => {
  const { token, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!token) return;

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/orders`,
          config,
        );
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    const fetchContacts = async () => {
      try {
        if (!token) return;

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/contacts`,
          config,
        );
        console.log("Fetched Contacts:", data);
        setContacts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching contacts:", error);
      }
    };

    const fetchData = async () => {
      if (authLoading) return;
      setLoading(true);
      await Promise.all([fetchOrders(), fetchContacts()]);
      setLoading(false);
    };

    fetchData();
  }, [token, authLoading]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center">Loading Authentication...</div>;

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-200">
          <div className="text-4xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Access Denied</h2>
          <p className="text-slate-500 mb-6">Please login as an Admin to view this dashboard.</p>
          <a href="/admin/login" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-12 pt-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Manage your orders and track messages.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <button 
              onClick={() => window.location.reload()}
              className="bg-white p-2 rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors"
              title="Refresh Data"
            >
              🔄
            </button>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 text-sm font-medium text-slate-600">
              Total Orders:{" "}
              <span className="text-indigo-600 font-bold">{orders.length}</span>
              <span className="ml-4 border-l border-slate-300 pl-4">
                Messages:{" "}
                <span className="text-green-600 font-bold">
                  {contacts.length}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* --- Tab Navigation --- */}
        <div className="flex space-x-4 border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab("orders")}
            className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors duration-200 focus:outline-none ${
              activeTab === "orders"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab("contacts")}
            className={`py-4 px-6 text-sm font-medium border-b-2 transition-colors duration-200 focus:outline-none ${
              activeTab === "contacts"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Contacts
          </button>
        </div>

        {/* --- Orders Content --- */}
        {loading && activeTab === "orders" ? (
          <TableSkeleton />
        ) : (
          activeTab === "orders" && (
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100 animate-fadeIn">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white">
                <h2 className="text-xl font-bold text-slate-800">
                  Recent Orders
                </h2>
                <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors">
                  View All
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold tracking-wider">
                      <th className="py-4 px-6 text-left w-24">Order ID</th>
                      <th className="py-4 px-6 text-left">Products</th>
                      <th className="py-4 px-6 text-left">Customer</th>
                      <th className="py-4 px-6 text-left">Shipping Info</th>
                      <th className="py-4 px-6 text-left">Amount & Payment</th>
                      <th className="py-4 px-6 text-left">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((order) => (
                      <tr
                        key={order._id}
                        className="hover:bg-slate-50/80 transition-colors duration-200 group"
                      >
                        <td className="py-5 px-6 whitespace-nowrap align-top">
                          <span className="font-mono text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 group-hover:border-indigo-200 group-hover:text-indigo-600 transition-colors">
                            #{order._id.slice(-6).toUpperCase()}
                          </span>
                        </td>

                        <td className="py-5 px-6 align-top">
                          <div className="space-y-4">
                            {order.orderItems.map((item, idx) => (
                              <div key={idx} className="flex items-start gap-4">
                                <div className="relative group/img flex-shrink-0">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-14 h-14 object-cover rounded-lg border border-slate-200 shadow-sm group-hover/img:scale-105 transition-transform"
                                  />
                                  <span className="absolute -top-2 -right-2 bg-slate-800 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm font-bold">
                                    {item.qty}
                                  </span>
                                </div>
                                <div className="flex flex-col pt-1">
                                  <span className="font-semibold text-sm text-slate-800 line-clamp-2 leading-tight">
                                    {item.title || item.name}
                                  </span>
                                  <span className="text-[11px] text-slate-400 mt-1">
                                    ID: {item.product || "N/A"}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </td>

                        <td className="py-5 px-6 align-top">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 text-sm">
                              {order.user?.name || "Unknown User"}
                            </span>
                            <span className="text-xs text-slate-500 mt-0.5">
                              {order.user?.email || "No Email"}
                            </span>
                          </div>
                        </td>

                        <td className="py-5 px-6 align-top min-w-[200px]">
                          <div className="flex flex-col text-sm text-slate-600 space-y-1">
                            {order.shippingAddress ? (
                              <>
                                <span className="font-medium text-slate-800 leading-tight">
                                  {order.shippingAddress.address}
                                </span>
                                <span className="text-xs text-slate-500">
                                  {order.shippingAddress.city},{" "}
                                  {order.shippingAddress.postalCode}
                                </span>
                                <span className="text-xs uppercase tracking-wide text-slate-400">
                                  {order.shippingAddress.country}
                                </span>
                                {order.shippingAddress.phone && (
                                  <span className="text-xs text-indigo-600 font-medium pt-1">
                                    {order.shippingAddress.phone}
                                  </span>
                                )}
                              </>
                            ) : (
                              <span className="text-slate-400 italic text-xs">
                                Address not available
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-5 px-6 align-top whitespace-nowrap">
                          <span className="font-bold text-slate-900 text-base">
                            ₹{order.totalPrice?.toLocaleString()}
                          </span>
                          <div className="mt-2">
                            {order.isPaid ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                Paid
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                Unpaid
                              </span>
                            )}
                          </div>
                          {order.paymentResult?.id && (
                            <div className="text-[10px] text-slate-400 mt-1 font-mono">
                              Tx: {order.paymentResult.id}
                            </div>
                          )}
                        </td>

                        <td className="py-5 px-6 align-top whitespace-nowrap">
                          <span className="text-xs font-medium text-slate-500">
                            {new Date(order.createdAt).toLocaleDateString(
                              undefined,
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </span>
                          <div className="text-[10px] text-slate-400 mt-1">
                            {new Date(order.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>
                      </tr>
                    ))}

                    {orders.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-20">
                          <div className="flex flex-col items-center justify-center text-slate-400">
                            <span className="text-4xl mb-4">📦</span>
                            <p className="text-lg font-medium text-slate-500">
                              No active orders found
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )
        )}

        {/* --- Contacts Content --- */}
        {loading && activeTab === "contacts" ? (
          <TableSkeleton />
        ) : (
          activeTab === "contacts" && (
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100 animate-fadeIn">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white">
                <h2 className="text-xl font-bold text-slate-800">
                  Contact Messages
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold tracking-wider">
                      <th className="py-4 px-6 text-left w-32">Date</th>
                      <th className="py-4 px-6 text-left">Name</th>
                      <th className="py-4 px-6 text-left">Email</th>
                      <th className="py-4 px-6 text-left">Phone</th>
                      <th className="py-4 px-6 text-left">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {contacts.map((contact) => (
                      <tr
                        key={contact._id}
                        className="hover:bg-slate-50/80 transition-colors duration-200"
                      >
                        <td className="py-5 px-6 whitespace-nowrap align-top text-xs text-slate-500 font-medium">
                          {new Date(contact.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-5 px-6 align-top">
                          <span className="font-bold text-slate-900 text-sm">
                            {contact.name}
                          </span>
                        </td>
                        <td className="py-5 px-6 align-top">
                          <span className="text-sm text-slate-600">
                            {contact.email}
                          </span>
                        </td>
                        <td className="py-5 px-6 align-top">
                          <span className="text-sm text-slate-600 font-medium">
                            {contact.phone}
                          </span>
                        </td>
                        <td className="py-5 px-6 align-top">
                          <p className="text-sm text-slate-700 leading-relaxed max-w-lg">
                            {contact.message}
                          </p>
                        </td>
                      </tr>
                    ))}
                    {contacts.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center py-20">
                          <div className="flex flex-col items-center justify-center text-slate-400">
                            <span className="text-4xl mb-4">📧</span>
                            <p className="text-lg font-medium text-slate-500">
                              No messages found
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
