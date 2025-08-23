/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Title from "../../components/Title";
import { assets, dashboardDummyData } from "../../assets/assets";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const StatCard = ({ icon, label, value }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    transition={{ type: "spring", stiffness: 200 }}
    className="flex items-center gap-4 bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex-1 cursor-pointer hover:shadow-md"
  >
    <img src={icon} alt={label} className="h-12 w-12 object-contain" />
    <div className="flex flex-col">
      <p className="text-gray-600 text-sm font-medium">{label}</p>
      <p className="text-lg font-semibold text-blue-600">{value}</p>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [Dashboarddata] = useState(dashboardDummyData);

  // Dummy revenue trend data
  const revenueTrend = [
    { month: "Jan", revenue: 1200 },
    { month: "Feb", revenue: 2100 },
    { month: "Mar", revenue: 1800 },
    { month: "Apr", revenue: 2500 },
    { month: "May", revenue: 3000 },
    { month: "Jun", revenue: 2700 },
  ];

  return (
    <div className="space-y-10">
      {/* Title Section */}
      <Title
        align="left"
        font="outfit"
        title="Dashboard"
        subtitle="Monitor your room listings, track bookings, analyze revenue, and visualize growth — all in one place."
      />

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <StatCard
          icon={assets.totalBookingIcon}
          label="Total Bookings"
          value={Dashboarddata.totalBookings}
        />
        <StatCard
          icon={assets.totalRevenueIcon}
          label="Total Revenue"
          value={`$${Dashboarddata.totalRevenue}`}
        />
      </div>

      {/* Revenue Trend Chart */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Revenue Trend (Last 6 Months)
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueTrend}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
            <XAxis dataKey="month" stroke="#374151" />
            <YAxis stroke="#374151" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 5, fill: "#2563eb" }}
              activeDot={{ r: 7, fill: "#1e40af" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Bookings */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Bookings
        </h2>
        <div className="w-full max-w-4xl border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto max-h-80 scrollbar-thin scrollbar-thumb-gray-300">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-4 font-medium text-gray-700">
                    Username
                  </th>
                  <th className="py-3 px-4 font-medium text-gray-700 max-sm:hidden">
                    Room Name
                  </th>
                  <th className="py-3 px-4 font-medium text-gray-700 text-center">
                    Total Amount
                  </th>
                  <th className="py-3 px-4 font-medium text-gray-700 text-center">
                    Payment Status
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-200">
                {Dashboarddata.bookings.map((item, index) => (
                  <motion.tr
                    key={index}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="transition-all"
                  >
                    <td className="py-3 px-4 text-gray-700">
                      {item.user.username}
                    </td>
                    <td className="py-3 px-4 text-gray-700 max-sm:hidden">
                      {item.room.roomType}
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-center">
                      ${item.totalPrice}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          item.isPaid
                            ? "bg-green-100 text-green-600"
                            : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {item.isPaid ? "Completed" : "Pending"}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
