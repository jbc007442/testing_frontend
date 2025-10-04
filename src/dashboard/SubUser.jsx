import React, { useState, useMemo } from "react";
import {
  Edit,
  Trash2,
  Search,
  Download,
  User,
  Mail,
  Phone,
  Tag,
  Calendar,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react";

const SubUser = () => {
  const [filters, setFilters] = useState({
    search: "",
    dateFrom: "",
    dateTo: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);

  const subUsers = [
    {
      id: 1,
      name: "test12",
      email: "test12@gmail.com",
      number: "9898767897",
      role: "subuser",
      properties: 0,
      date: "2024-10-26",
    },
    {
      id: 2,
      name: "test09",
      email: "test09@gmail.com",
      number: "9898989898",
      role: "builder",
      properties: 0,
      date: "2024-10-31",
    },
    {
      id: 3,
      name: "test03",
      email: "test03@gmail.com",
      number: "9898988888",
      role: "manager",
      properties: 3,
      date: "2024-09-15",
    },
    // Add more users as needed
  ];

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to the first page on filter change
  };

  // Filtered users based on search and date range
  const filteredUsers = useMemo(() => {
    return subUsers.filter((user) => {
      const searchMatch = Object.values(user).some((value) =>
        value.toString().toLowerCase().includes(filters.search.toLowerCase())
      );

      const dateFromMatch =
        !filters.dateFrom || new Date(user.date) >= new Date(filters.dateFrom);

      const dateToMatch =
        !filters.dateTo || new Date(user.date) <= new Date(filters.dateTo);

      return searchMatch && dateFromMatch && dateToMatch;
    });
  }, [subUsers, filters]);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  // Handle CSV export
  const handleExport = () => {
    const headers = ["Name", "Email", "Number", "Role", "Properties", "Date"];
    const csvContent = [
      headers.join(","),
      ...filteredUsers.map((user) =>
        [
          user.name,
          user.email,
          user.number,
          user.role,
          user.properties,
          user.date,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "sub_users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Combined Filter Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        {/* Heading */}
        <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">
          User Filters
        </h3>

        {/* Filter Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Search Field */}
          <div className="relative">
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="search"
            >
              Search User
            </label>
            <Search className="absolute left-3 top-[2.9rem] transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              id="search"
              type="text"
              placeholder="Enter name, email, or number"
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            />
          </div>

          {/* Date From Field */}
          <div className="relative">
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="dateFrom"
            >
              From Date
            </label>
            <input
              id="dateFrom"
              type="date"
              value={filters.dateFrom}
              onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            />
          </div>

          {/* Date To Field */}
          <div className="relative">
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="dateTo"
            >
              To Date
            </label>
            <input
              id="dateTo"
              type="date"
              value={filters.dateTo}
              onChange={(e) => handleFilterChange("dateTo", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-200"
            />
          </div>
        </div>
      </div>

      {/* Pagination and Export */}
      <div className="flex items-center justify-between mb-4">
        <select
          value={usersPerPage}
          onChange={(e) => {
            setUsersPerPage(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 cursor-pointer"
        >
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
        </select>

        <button
          onClick={handleExport}
          className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <Download className="h-4 w-4 mr-2 inline" />
          Export
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <table className="w-full table-auto">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700">
            <tr>
              {[
                { name: "Name", icon: User },
                { name: "Email", icon: Mail },
                { name: "Number", icon: Phone },
                { name: "Role", icon: Tag },
                { name: "Properties", icon: Tag },
                { name: "Date", icon: Calendar },
                { name: "Manage", icon: null },
              ].map(({ name, icon: Icon }, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wide"
                >
                  <div className="flex items-center gap-2">
                    {Icon && <Icon className="h-4 w-4 text-gray-500" />}
                    {name}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user, index) => (
              <tr
                key={user.id}
                className={`${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-blue-50 transition-all duration-300`}
              >
                <td className="px-6 py-4 text-sm text-gray-800 font-medium">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.email}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.number}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.role}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.properties}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.date}</td>
                <td className="px-6 py-4 flex items-center gap-4">
                  <button
                    className="text-blue-600 hover:text-blue-800 transition-all duration-200"
                    title="Edit"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800 transition-all duration-200"
                    title="Delete"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <div className="flex justify-between items-center mt-8 bg-gradient-to-r from-gray-50 via-white to-gray-100 shadow-lg p-6 rounded-xl">
        {/* Current Page Indicator */}
        <div className="text-sm font-medium text-gray-700">
          Page <span className="font-bold text-blue-600">{currentPage}</span> of{" "}
          <span className="font-bold text-blue-600">{totalPages}</span>
        </div>

        {/* Pagination Buttons */}
        <div className="flex items-center gap-3">
          {/* First Button */}
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className={`px-5 py-3 rounded-lg font-medium shadow-md flex items-center gap-2 ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg"
            } transition-all duration-300 ease-in-out`}
          >
            <ChevronsLeft className="h-4 w-4 animate-[wiggle_1s_ease-in-out_infinite]" />
            First
          </button>

          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-5 py-3 rounded-lg font-medium shadow-md flex items-center gap-2 ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg"
            } transition-all duration-300 ease-in-out`}
          >
            <ChevronLeft className="h-4 w-4 animate-bounce" />
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-2">
            {[...Array(totalPages).keys()].map((num) => (
              <button
                key={num + 1}
                onClick={() => setCurrentPage(num + 1)}
                className={`px-4 py-2 rounded-lg font-medium shadow-md ${
                  currentPage === num + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-900"
                } transition-all duration-300 ease-in-out`}
              >
                {num + 1}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className={`px-5 py-3 rounded-lg font-medium shadow-md flex items-center gap-2 ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg"
            } transition-all duration-300 ease-in-out`}
          >
            Next
            <ChevronRight className="h-4 w-4 animate-bounce" />
          </button>

          {/* Last Button */}
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className={`px-5 py-3 rounded-lg font-medium shadow-md flex items-center gap-2 ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg"
            } transition-all duration-300 ease-in-out`}
          >
            Last
            <ChevronsRight className="h-4 w-4 animate-[wiggle_1s_ease-in-out_infinite]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubUser;
