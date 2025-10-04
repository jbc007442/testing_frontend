import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Download, Filter } from "lucide-react";

const PaymentHistory = () => {
  // Sample payment data
  const paymentData = [
    {
      id: "#INV-2023-001",
      date: "May 15, 2023",
      amount: "$1,250.00",
      status: "Completed",
      method: "Visa ****4321",
    },
    {
      id: "#INV-2023-002",
      date: "June 22, 2023",
      amount: "$875.50",
      status: "Pending",
      method: "Mastercard ****7890",
    },
    {
      id: "#INV-2023-003",
      date: "July 10, 2023",
      amount: "$2,340.75",
      status: "Completed",
      method: "American Express ****5678",
    },
    {
      id: "#INV-2023-004",
      date: "August 5, 2023",
      amount: "$1,675.25",
      status: "Completed",
      method: "Visa ****1234",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "text-emerald-500 bg-emerald-50";
      case "Pending":
        return "text-amber-500 bg-amber-50";
      default:
        return "text-gray-500 bg-gray-50";
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(3);
  const [statusFilter, setStatusFilter] = useState("");

  const filteredData = paymentData.filter((payment) =>
    statusFilter ? payment.status === statusFilter : true
  );

  const indexOfLastPayment = currentPage * itemsPerPage;
  const indexOfFirstPayment = indexOfLastPayment - itemsPerPage;
  const currentPayments = filteredData.slice(
    indexOfFirstPayment,
    indexOfLastPayment
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const exportToCSV = () => {
    const csvData = [
      ["Invoice ID", "Date", "Amount", "Status", "Payment Method"],
      ...filteredData.map((payment) => [
        payment.id,
        payment.date,
        payment.amount,
        payment.status,
        payment.method,
      ]),
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      csvData.map((row) => row.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "payment_history.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg max-w-7xl mx-auto my-12">
      {/* Header */}
      <div className="p-6 flex justify-between items-center bg-gradient-to-r from-indigo-600 to-blue-600 rounded-t-lg">
        <div>
          <h2 className="text-2xl font-bold text-white">Payment History</h2>
          <p className="text-white/80 text-sm">
            Overview of your recent transactions
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Filter Dropdown */}
          <div className="relative flex items-center">
            <Filter className="absolute left-3 text-gray-500 w-5 h-5" />
            <select
              onChange={(e) => setStatusFilter(e.target.value)}
              value={statusFilter}
              className="appearance-none bg-white pl-10 pr-6 py-2 rounded-md text-sm border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">All</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {/* Export Button */}
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 text-sm font-medium rounded-md shadow-md hover:shadow-lg hover:bg-gray-50 transition-all"
          >
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="text-left py-3 px-4">Invoice ID</th>
              <th className="text-left py-3 px-4">Date</th>
              <th className="text-left py-3 px-4">Amount</th>
              <th className="text-left py-3 px-4">Status</th>
              <th className="text-left py-3 px-4">Payment Method</th>
            </tr>
          </thead>
          <tbody>
            {currentPayments.map((payment) => (
              <tr
                key={payment.id}
                className="border-b last:border-b-0 hover:bg-gray-50"
              >
                <td className="py-3 px-4 font-medium">{payment.id}</td>
                <td className="py-3 px-4 text-gray-600">{payment.date}</td>
                <td className="py-3 px-4 font-semibold text-gray-800">
                  {payment.amount}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`py-1 px-3 rounded-full text-xs font-medium ${getStatusColor(
                      payment.status
                    )}`}
                  >
                    {payment.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">{payment.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-4 flex justify-between items-center bg-gray-50 rounded-b-lg">
        <p className="text-sm text-gray-600">
          Showing {currentPage * itemsPerPage - itemsPerPage + 1}-
          {Math.min(currentPage * itemsPerPage, filteredData.length)} of{" "}
          {filteredData.length} transactions
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-100 rounded-md text-gray-600 font-medium shadow-sm hover:shadow-md disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4 inline-block" /> Previous
          </button>
          <button
            onClick={() => paginate(currentPage + 1)}
            disabled={
              currentPage === Math.ceil(filteredData.length / itemsPerPage)
            }
            className="px-4 py-2 bg-indigo-600 text-white rounded-md font-medium shadow-md hover:shadow-lg disabled:opacity-50"
          >
            Next <ChevronRight className="w-4 h-4 inline-block" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
