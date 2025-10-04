import React, { useState, useMemo } from "react";
import {
  Search,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Home,
  User,
  Mail,
  Clock,
  Download,
} from "lucide-react";

const Enquiry = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const enquiries = Array.from({ length: 100 }, (_, index) => ({
    id: index + 1,
    property: `Property ${index + 1}`,
    customer: `Customer ${index + 1}`,
    email: `customer${index + 1}@example.com`,
    date: new Date(2024, 10, 20 - (index % 30)).toISOString().split("T")[0],
    status: index % 2 === 0 ? "New" : "In Progress",
  }));

  // Filtering logic
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((enquiry) => {
      const matchesSearch = enquiry.property
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesDateFrom =
        !dateFrom || new Date(enquiry.date) >= new Date(dateFrom);
      const matchesDateTo =
        !dateTo || new Date(enquiry.date) <= new Date(dateTo);
      return matchesSearch && matchesDateFrom && matchesDateTo;
    });
  }, [searchTerm, dateFrom, dateTo, enquiries]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentEnquiries = filteredEnquiries.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredEnquiries.length / itemsPerPage);

  // CSV Export
  const handleExportCSV = () => {
    const headers = ["Property", "Customer", "Email", "Date", "Status"];
    const csvContent = [
      headers.join(","),
      ...filteredEnquiries.map((enquiry) =>
        [
          enquiry.property,
          enquiry.customer,
          enquiry.email,
          enquiry.date,
          enquiry.status,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "enquiries.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Filter Section */}
        <div className="bg-gradient-to-br from-white via-gray-100 to-gray-50 shadow-md rounded-lg p-6 grid grid-cols-1 gap-4 md:grid-cols-3 border border-gray-200">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search property..."
              className="w-full pl-12 pr-4 py-3 text-sm border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Date From Filter */}
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="date"
              className="w-full pl-12 pr-4 py-3 text-sm border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>

          {/* Date To Filter */}
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="date"
              className="w-full pl-12 pr-4 py-3 text-sm border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-500 hover:via-blue-600 hover:to-blue-700 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Download className="inline h-4 w-4 mr-2" />
            Export CSV
          </button>

          {/* Items Per Page Selector */}
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1); // Reset to first page
            }}
            className="relative inline-block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-md shadow-md hover:from-blue-500 hover:via-blue-600 hover:to-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 cursor-pointer"
          >
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
            <option value={50}>50 / page</option>
            <option value={100}>100 / page</option>
          </select>
        </div>

        {/* Table Section */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden mt-8">
          <table className="w-full table-auto">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                {[
                  { label: "Property", icon: Home },
                  { label: "Customer", icon: User },
                  { label: "Email", icon: Mail },
                  { label: "Date", icon: Calendar },
                  { label: "Status", icon: Clock },
                ].map(({ label, icon: Icon }) => (
                  <th
                    key={label}
                    className="px-6 py-3 text-left text-sm font-semibold"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-gray-500" />
                      {label}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentEnquiries.map((enquiry, index) => (
                <tr
                  key={enquiry.id}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100 transition duration-200`}
                >
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {enquiry.property}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {enquiry.customer}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {enquiry.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {enquiry.date}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        enquiry.status === "New"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {enquiry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <div className="text-sm text-gray-600">
            Showing {indexOfFirstItem + 1} to{" "}
            {Math.min(indexOfLastItem, filteredEnquiries.length)} of{" "}
            {filteredEnquiries.length} enquiries
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg font-medium ${
                currentPage === 1
                  ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                  : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
              } transition duration-200`}
            >
              First
            </button>
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg font-medium ${
                currentPage === 1
                  ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                  : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
              } transition duration-200`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {[...Array(totalPages).keys()]
              .slice(Math.max(0, currentPage - 3), currentPage + 2)
              .map((num) => (
                <button
                  key={num}
                  onClick={() => setCurrentPage(num + 1)}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    currentPage === num + 1
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
                  } transition duration-200`}
                >
                  {num + 1}
                </button>
              ))}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg font-medium ${
                currentPage === totalPages
                  ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                  : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
              } transition duration-200`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg font-medium ${
                currentPage === totalPages
                  ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                  : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
              } transition duration-200`}
            >
              Last
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enquiry;
