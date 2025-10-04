import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  DollarSign,
  Users,
  Eye,
} from "lucide-react";

const stats = [
  {
    title: "Total Properties",
    value: "2,856",
    icon: Building2,
    change: 12.5,
    isIncrease: true,
    bgColor: "bg-orange-500",
  },
  {
    title: "Total Revenue",
    value: "$285.6K",
    icon: DollarSign,
    change: 8.2,
    isIncrease: true,
    bgColor: "bg-green-500",
  },
  {
    title: "Total Users",
    value: "18.6K",
    icon: Users,
    change: 3.2,
    isIncrease: false,
    bgColor: "bg-blue-500",
  },
  {
    title: "Total Views",
    value: "156.2K",
    icon: Eye,
    change: 14.5,
    isIncrease: true,
    bgColor: "bg-purple-500",
  },
];

const Dashboard = ({ isDarkMode }) => {
  return (
    <div className="py-12 px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className={`relative p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 ${
              isDarkMode ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"
            }`}
          >
            <div
              className={`absolute -top-6 left-6 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${stat.bgColor}`}
            >
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="pl-16 pt-2">
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-sm mb-3">{stat.title}</p>
              <div
                className={`flex items-center text-sm ${
                  stat.isIncrease
                    ? isDarkMode
                      ? "text-green-400"
                      : "text-green-600"
                    : isDarkMode
                    ? "text-red-400"
                    : "text-red-600"
                }`}
              >
                {stat.change}%
                {stat.isIncrease ? (
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 ml-1" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2
        className={`text-lg font-semibold mb-6 ${
          isDarkMode ? "text-gray-300" : "text-gray-900"
        }`}
      >
        Featured Properties
      </h2>
    </div>
  );
};

export default Dashboard;
