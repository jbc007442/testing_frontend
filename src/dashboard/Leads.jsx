import React, { useState, useMemo } from "react";
import {
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  Calendar,
  User,
  Mail,
  Phone,
  MessageSquare,
  Tag,
  Home,
} from "lucide-react";

const Leads = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [leadsPerPage, setLeadsPerPage] = useState(10);

  const [leads] = useState(
    Array.from({ length: 200 }, (_, idx) => ({
      id: idx + 1,
      name: `Lead ${idx + 1}`,
      email: `lead${idx + 1}@example.com`,
      number: `123-456-${(1000 + idx).toString().slice(-4)}`,
      message: `Message from Lead ${idx + 1}`,
      owner: `Owner ${Math.ceil((idx + 1) / 10)}`,
      date: new Date(2024, 10, 23 - idx).toISOString().split("T")[0],
      status: idx % 3 === 0 ? "New" : idx % 3 === 1 ? "Contacted" : "Viewing",
    }))
  );

  const filteredAndSortedLeads = useMemo(() => {
    let filtered = [...leads];

    // Search Filter
    if (searchTerm) {
      filtered = filtered.filter((lead) =>
        Object.values(lead).some((value) =>
          value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Status Filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((lead) => lead.status === statusFilter);
    }

    // Date Range Filter
    if (dateFrom) {
      filtered = filtered.filter(
        (lead) => new Date(lead.date) >= new Date(dateFrom)
      );
    }

    if (dateTo) {
      filtered = filtered.filter(
        (lead) => new Date(lead.date) <= new Date(dateTo)
      );
    }

    // Sorting Logic
    if (sortField) {
      filtered.sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        if (sortField === "date") {
          return sortDirection === "asc"
            ? new Date(aValue) - new Date(bValue)
            : new Date(bValue) - new Date(aValue);
        }
        return sortDirection === "asc"
          ? aValue > bValue
            ? 1
            : -1
          : aValue < bValue
          ? 1
          : -1;
      });
    }

    return filtered;
  }, [
    leads,
    searchTerm,
    sortField,
    sortDirection,
    statusFilter,
    dateFrom,
    dateTo,
  ]);

  // Pagination Logic
  const indexOfLastLead = currentPage * leadsPerPage;
  const indexOfFirstLead = indexOfLastLead - leadsPerPage;
  const currentLeads = filteredAndSortedLeads.slice(
    indexOfFirstLead,
    indexOfLastLead
  );
  const totalPages = Math.ceil(filteredAndSortedLeads.length / leadsPerPage);

  // Sorting Handler
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const downloadExcel = () => {
    const headers = [
      "Name",
      "Email",
      "Number",
      "Message",
      "Owner",
      "Date",
      "Status",
    ];
    const csvContent = [
      headers.join(","),
      ...filteredAndSortedLeads.map((lead) =>
        [
          lead.name,
          lead.email,
          lead.number,
          lead.message,
          lead.owner,
          lead.date,
          lead.status,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "luxury-leads.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statusBadgeStyles = {
    New: "bg-green-100 text-green-800",
    Contacted: "bg-blue-100 text-blue-800",
    Viewing: "bg-purple-100 text-purple-800",
  };

  return (
    <div className="min-h-screen py-8">
      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4">
        {/* Filters Section */}
        <div className="bg-gradient-to-br from-white via-gray-100 to-gray-50 shadow-xl rounded-xl p-6 grid grid-cols-1 gap-y-6 gap-x-4 md:grid-cols-4 border border-gray-200">
          {/* Search Input */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search leads..."
              className="w-full pl-12 pr-4 py-3 text-sm border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <div className="relative flex items-center">
            <Tag className="absolute left-4 text-gray-400 h-5 w-5" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-12 pr-4 py-3 text-sm border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
            >
              <option value="all">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Viewing">Viewing</option>
            </select>
          </div>

          {/* Date Range Filter */}
          <div className="relative col-span-1 md:col-span-2 flex flex-col sm:flex-row gap-4 sm:gap-2 items-center sm:items-stretch">
            {/* Date From */}
            <div className="relative flex items-center w-full">
              <Calendar className="absolute left-4 text-gray-400 h-5 w-5" />
              <input
                type="date"
                className="w-full pl-12 py-3 text-sm border border-gray-300 rounded-lg sm:rounded-l-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>

            {/* Date To */}
            <div className="relative flex items-center w-full">
              <Calendar className="absolute left-4 text-gray-400 h-5 w-5 sm:hidden" />
              <input
                type="date"
                className="w-full pl-12 py-3 text-sm border border-gray-300 rounded-lg sm:rounded-r-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 hover:shadow-md"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="mt-4 flex flex-col md:flex-row items-center gap-3 justify-between">
          {/* Export Button */}
          <button
            onClick={downloadExcel}
            className="relative h-8 inline-flex items-center text-xs justify-center px-3 font-medium text-white transition-all duration-200 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-md shadow-lg hover:from-blue-500 hover:via-blue-600 hover:to-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 group"
          >
            <Download className="h-4 w-4 mr-1 text-white group-hover:animate-bounce" />
            Export
          </button>

          {/* Leads Per Page Selector */}
          <div className="relative inline-block">
            <select
              value={leadsPerPage}
              onChange={(e) => {
                setLeadsPerPage(Number(e.target.value));
                setCurrentPage(1); // Reset to the first page
              }}
              className="relative block w-full text-xs font-medium text-white bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 border-none rounded-md shadow-lg cursor-pointer px-3 py-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 hover:from-blue-500 hover:via-blue-600 hover:to-blue-700 hover:shadow-md"
            >
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={50}>50 / page</option>
              <option value={100}>100 / page</option>
            </select>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="mt-8 max-w-7xl mx-auto px-4">
        <div className="bg-white shadow rounded-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                {[
                  { label: "Lead", icon: User },
                  { label: "Email", icon: Mail },
                  { label: "Number", icon: Phone },
                  { label: "Message", icon: MessageSquare },
                  { label: "Owner", icon: Home },
                  { label: "Date", icon: Calendar },
                  { label: "Status", icon: Tag },
                ].map(({ label, icon: Icon }) => (
                  <th
                    key={label}
                    className="px-6 py-3 text-left text-sm font-semibold text-gray-700"
                    onClick={() => handleSort(label.toLowerCase())}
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
              {currentLeads.map((lead, index) => (
                <tr
                  key={lead.id}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td className="px-6 py-4">{lead.name}</td>
                  <td className="px-6 py-4">{lead.email}</td>
                  <td className="px-6 py-4">{lead.number}</td>
                  <td className="px-6 py-4">{lead.message}</td>
                  <td className="px-6 py-4">{lead.owner}</td>
                  <td className="px-6 py-4">{lead.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusBadgeStyles[lead.status]
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap justify-center items-center mt-6 gap-2">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className={`px-3 py-2 rounded-lg font-medium text-sm ${
              currentPage === 1
                ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
            } transition duration-200 ease-in-out`}
          >
            First
          </button>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-3 py-2 rounded-lg font-medium text-sm ${
              currentPage === 1
                ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
            } transition duration-200 ease-in-out flex items-center`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Pagination Numbers */}
          {(() => {
            const paginationRange = 5; // Show only 5 pagination numbers at a time
            const rangeStart = Math.max(
              Math.min(
                currentPage - Math.floor(paginationRange / 2),
                totalPages - paginationRange + 1
              ),
              1
            );
            const rangeEnd = Math.min(
              rangeStart + paginationRange - 1,
              totalPages
            );

            const pages = [];
            for (let i = rangeStart; i <= rangeEnd; i++) {
              pages.push(i);
            }

            return pages.map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg font-medium text-sm ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
                } transition duration-200 ease-in-out`}
              >
                {page}
              </button>
            ));
          })()}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className={`px-3 py-2 rounded-lg font-medium text-sm ${
              currentPage === totalPages
                ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
            } transition duration-200 ease-in-out flex items-center`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className={`px-3 py-2 rounded-lg font-medium text-sm ${
              currentPage === totalPages
                ? "text-gray-400 bg-gray-200 cursor-not-allowed"
                : "text-blue-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-900"
            } transition duration-200 ease-in-out`}
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
};

export default Leads;
