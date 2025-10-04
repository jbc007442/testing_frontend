// import React, { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { getProperties, deleteProperty } from "../redux/user/propertySlice";
// import { Modal } from "antd";

// const ManageProperty = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // State to manage the selected property type
//   const [selectedType, setSelectedType] = useState("sell");

//   // Redux state
//   const { properties, loading, error } = useSelector((state) => state.property);

//   // Fetch properties on component mount
//   useEffect(() => {
//     dispatch(getProperties());
//   }, [dispatch]);

//   // Handle delete confirmation and dispatch action
//   const handleDelete = (id, type) => {
//     Modal.confirm({
//       title: "Are you sure you want to delete this property?",
//       content: "This action cannot be undone.",
//       okText: "Yes",
//       okType: "danger",
//       cancelText: "No",
//       onOk() {
//         dispatch(deleteProperty({ id, type }));
//       },
//     });
//   };

//   // Navigate to edit page
//   const handleEdit = (id, type) => {
//     navigate(`/edit-property/${id}/${type}`);
//   };

//   // Filter properties based on the selected type
//   const filteredProperties = properties
//     .filter((property) => property.type === selectedType)
//     // Sort the filtered properties by createdAt in descending order
//     .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

//   // Handle loading and error states
//   if (loading) return <div className="m-20">Loading...</div>;
//   if (error) return <div className="m-20 text-red-500">Error: {error}</div>;

//   return (
//     <div className="m-20">
//       <h1 className="text-3xl font-semibold mb-5">Properties</h1>

//       {/* Filter Buttons */}
//       <div className="flex space-x-4 mb-5">
//         {["sell", "rent", "pg"].map((type) => (
//           <button
//             key={type}
//             onClick={() => setSelectedType(type)}
//             className={`px-4 py-2 rounded ${
//               selectedType === type ? "bg-blue-500 text-white" : "bg-gray-200"
//             }`}
//           >
//             {type.charAt(0).toUpperCase() + type.slice(1)}
//           </button>
//         ))}
//       </div>

//       {/* Properties List */}
//       <div className="space-y-4">
//         {filteredProperties.map((property) => (
//           <div key={property._id} className="p-4 border rounded-md shadow-sm">
//             <h2 className="text-xl font-medium">
//               Name: {property.propertyname}
//             </h2>
//             {/* Display fields based on property type */}
//             {property.type === "sell" && (
//               <>
//                 <p>Property Type: {property.propertytype}</p>
//                 <p>Location: {property.address}</p>
//                 <p>Sell Price: {property.prices}</p>
//                 {/* Add any additional fields specific to "sell" */}
//               </>
//             )}

//             {property.type === "rent" && (
//               <>
//                 <p>Property Type: {property.propertytype}</p>
//                 <p>Location: {property.address}</p>
//                 <p>Rent Price: {property.prices}</p>
//                 {/* Add any additional fields specific to "rent" */}
//               </>
//             )}

//             {property.type === "pg" && (
//               <>
//                 <p>Property Type: {property.propertytype}</p>
//                 <p>Location: {property.address}</p>
//                 <p>PG Price: {property.prices}</p>
//                 <p>PG Sharing: {property.sharing}</p>
//                 {/* Add any additional fields specific to "pg" */}
//               </>
//             )}
//             <p>Listed on: {new Date(property.createdAt).toLocaleString()}</p>
//             <div className="mt-2 flex space-x-2">
//               <button
//                 onClick={() => handleEdit(property._id, property.type)}
//                 className="bg-blue-500 text-white px-4 py-2 rounded"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(property._id, property.type)}
//                 className="bg-red-500 text-white px-4 py-2 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageProperty;

// import React, { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { getProperties, deleteProperty } from "../redux/user/propertySlice";
// import { message } from "../component/toastify/customtoastify";

// const ManageProperty = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // State management
//   const [selectedType, setSelectedType] = useState("sell");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortOrder, setSortOrder] = useState("newest");
//   const [filterDate, setFilterDate] = useState(null);

//   // Redux state
//   const { properties, loading, error } = useSelector((state) => state.property);

//   // Fetch properties on component mount
//   useEffect(() => {
//     dispatch(getProperties());
//   }, [dispatch]);

//   // Advanced filtering and sorting
//   const filteredProperties = properties
//     .filter(
//       (property) =>
//         property.type === selectedType &&
//         (searchTerm === "" ||
//           property.propertyname
//             .toLowerCase()
//             .includes(searchTerm.toLowerCase()) ||
//           property.address.toLowerCase().includes(searchTerm.toLowerCase())) &&
//         (!filterDate ||
//           new Date(property.createdAt).toDateString() ===
//             filterDate.toDateString())
//     )
//     .sort((a, b) => {
//       const dateA = new Date(a.createdAt);
//       const dateB = new Date(b.createdAt);
//       return sortOrder === "newest"
//         ? dateB.getTime() - dateA.getTime()
//         : dateA.getTime() - dateB.getTime();
//     });

//   // Property type mapping
//   const propertyTypeLabels = {
//     sell: "For Sale",
//     rent: "For Rent",
//     pg: "Paying Guest",
//   };

//   // Delete handler
//   const handleDelete = (id, type) => {
//     if (window.confirm("Are you sure you want to delete this property?")) {
//       dispatch(deleteProperty({ id, type }));
//     }
//   };

//   // Edit handler
//   const handleEdit = (id, type) => {
//     navigate(`/edit-property/${id}/${type}`);
//   };

//   // Render loading state
//   if (loading)
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
//         <div className="animate-pulse text-2xl font-semibold text-gray-600">
//           Loading Luxurious Properties...
//         </div>
//       </div>
//     );

//   // Render error state
//   if (error)
//     return (
//       <div className="min-h-screen bg-red-50 flex items-center justify-center">
//         <div className="text-2xl text-red-600 font-bold">Error: {error}</div>
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
//       {/* Header */}
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-12">
//           Luxury Property Management
//         </h1>

//         {/* Filters */}
//         <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-2xl p-6 mb-12">
//           <div className="flex flex-wrap gap-4 items-center justify-between">
//             {/* Property Type Filters */}
//             <div className="flex space-x-2">
//               {Object.keys(propertyTypeLabels).map((type) => (
//                 <button
//                   key={type}
//                   onClick={() => setSelectedType(type)}
//                   className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
//                     selectedType === type
//                       ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
//                       : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                   }`}
//                 >
//                   {propertyTypeLabels[type]}
//                 </button>
//               ))}
//             </div>

//             {/* Search Input */}
//             <div className="flex-grow max-w-md mx-4">
//               <input
//                 type="text"
//                 placeholder="Search properties by name or location"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full px-4 py-2 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
//               />
//             </div>

//             {/* Sort and Additional Filters */}
//             <div className="flex space-x-2">
//               {/* Sort Order Toggle */}
//               <button
//                 onClick={() =>
//                   setSortOrder(sortOrder === "newest" ? "oldest" : "newest")
//                 }
//                 className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all duration-300"
//               >
//                 {sortOrder === "newest" ? "Newest First" : "Oldest First"}
//               </button>

//               {/* Date Filter */}
//               <input
//                 type="date"
//                 onChange={(e) => setFilterDate(new Date(e.target.value))}
//                 className="px-4 py-2 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Properties Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredProperties.map((property) => (
//             <div
//               key={property._id}
//               className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
//             >
//               {/* Property Card Header */}
//               <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
//                 <h2 className="text-2xl font-bold text-white truncate">
//                   {property.propertyname}
//                 </h2>
//                 <span className="text-sm text-white/80">
//                   {propertyTypeLabels[property.type]}
//                 </span>
//               </div>

//               {/* Property Details */}
//               <div className="p-6">
//                 <div className="space-y-3 mb-6">
//                   <div className="flex items-center">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-6 w-6 text-blue-500 mr-3"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
//                       />
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//                       />
//                     </svg>
//                     <p className="text-gray-700">{property.address}</p>
//                   </div>

//                   <div className="flex items-center">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-6 w-6 text-green-500 mr-3"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//                       />
//                     </svg>
//                     <p className="text-gray-700">
//                       Listed:{" "}
//                       {new Date(property.createdAt).toLocaleDateString()}
//                     </p>
//                   </div>

//                   <div className="text-xl font-bold text-gray-900 mt-4">
//                     {property.type === "pg"
//                       ? `PG Price: ${property.prices} | Sharing: ${property.sharing}`
//                       : `Price: ${property.prices}`}
//                   </div>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex space-x-4">
//                   <button
//                     onClick={() => handleEdit(property._id, property.type)}
//                     className="flex-1 bg-blue-500 text-white py-2 rounded-full hover:bg-blue-600 transition-all duration-300"
//                   >
//                     Edit Property
//                   </button>
//                   <button
//                     onClick={() => handleDelete(property._id, property.type)}
//                     className="flex-1 bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition-all duration-300"
//                   >
//                     Delete Property
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Empty State */}
//         {filteredProperties.length === 0 && (
//           <div className="text-center py-16">
//             <h3 className="text-3xl font-semibold text-gray-500">
//               No Properties Found
//             </h3>
//             <p className="text-gray-400 mt-4">
//               Try adjusting your search or filters
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ManageProperty;

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getProperties, deleteProperty } from "../redux/user/propertySlice";
import { message } from "../component/toastify/customtoastify";
import {
  Edit3,
  Trash2,
  MapPin,
  Calendar,
  Home,
  DollarSign,
  Users,
  Building2,
  Clock,
  ClipboardList,
} from "lucide-react";

const ManageProperty = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // State management
  const [selectedType, setSelectedType] = useState("sell");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [filterDate, setFilterDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Redux state
  const { properties, loading, error } = useSelector((state) => state.property);

  // Fetch properties on component mount
  useEffect(() => {
    dispatch(getProperties());
  }, [dispatch]);

  // Advanced filtering and sorting
  const filteredProperties = properties
    .filter(
      (property) =>
        property.type === selectedType &&
        (searchTerm === "" ||
          property.propertyname
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          property.address.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (!filterDate ||
          new Date(property.createdAt).toDateString() ===
            filterDate.toDateString())
    )
    .sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sortOrder === "newest"
        ? dateB.getTime() - dateA.getTime()
        : dateA.getTime() - dateB.getTime();
    });

  // Property type mapping
  const propertyTypeLabels = {
    sell: "For Sale",
    rent: "For Rent",
    pg: "Paying Guest",
  };

  // Show modal to confirm delete
  const confirmDelete = (property) => {
    setSelectedProperty(property);
    setModalVisible(true);
  };

  // Handle delete action
  const handleDelete = () => {
    if (selectedProperty) {
      dispatch(
        deleteProperty({
          id: selectedProperty._id,
          type: selectedProperty.type,
        })
      );
      message.success("Property deleted successfully!");
    }
    setModalVisible(false);
    setSelectedProperty(null);
  };

  // Edit handler
  const handleEdit = (id, type) => {
    navigate(`/dashboard/editproperty/${id}/${type}`);
  };

  // Modal Component
  const Modal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-[500px] bg-white/90 rounded-2xl shadow-2xl border-2 border-gray-100 transform transition-all duration-300 hover:scale-[1.02]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-600 rounded-t-2xl p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white">
              Confirm Property Deletion
            </h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white/80"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-8 space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            You are about to permanently delete the property
            <span className="font-bold text-blue-600 ml-2">
              "{selectedProperty?.propertyname}"
            </span>
          </p>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-red-700">
              This action will permanently remove the property and cannot be
              undone.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              onClick={() => setModalVisible(false)}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold 
          hover:bg-gray-200 transition-all duration-300 
          border border-gray-200 shadow-sm hover:shadow-md"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-600 
          text-white rounded-lg font-semibold 
          hover:from-blue-700 hover:to-blue-700 
          transition-all duration-300 
          shadow-lg hover:shadow-xl 
          transform hover:-translate-y-1"
            >
              Confirm Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white text-gray-800 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-12">
          Manage Properties
        </h1>

        {/* Filters */}
        <div className="bg-gray-100 rounded-lg shadow-lg p-6 mb-12">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            {/* Property Type Filters */}
            <div className="flex space-x-3">
              {Object.keys(propertyTypeLabels).map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    selectedType === type
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-200 hover:bg-gray-300 text-gray-600"
                  }`}
                >
                  {propertyTypeLabels[type]}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex-grow max-w-md mx-4">
              <input
                type="text"
                placeholder="Search by name or location"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Sort and Date Filters */}
            <div className="flex space-x-3">
              {/* Sort Order Toggle */}
              <button
                onClick={() =>
                  setSortOrder(sortOrder === "newest" ? "oldest" : "newest")
                }
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 text-sm text-gray-600"
              >
                {sortOrder === "newest" ? "Newest First" : "Oldest First"}
              </button>

              {/* Date Filter */}
              <input
                type="date"
                onChange={(e) => setFilterDate(new Date(e.target.value))}
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <div
              key={property._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl group"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={property.propertyname}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Details Section */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">{property.propertyname}</h2>
                  <div className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    {propertyTypeLabels[property.type]}
                  </div>
                </div>
                <div className="text-sm text-gray-600 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {property.address}
                </div>
                <div className="text-sm text-gray-600 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-green-500" />
                  Listed on: {new Date(property.createdAt).toLocaleDateString()}
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-base text-blue-700 flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    {property.type === "pg"
                      ? `PG Price: ${property.prices}`
                      : `Price: ${property.prices}`}
                  </div>
                  {property.type === "pg" && (
                    <div className="text-sm flex items-center gap-2">
                      <Users className="w-4 h-4 text-indigo-500" />
                      Sharing: {property.sharing}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between gap-4 mt-4">
                  <button
                    onClick={() => handleEdit(property._id, property.type)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => confirmDelete(property)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-2xl font-medium text-gray-500">
              No Properties Found
            </h3>
            <p className="text-gray-400 mt-4">
              Try adjusting your filters or search terms.
            </p>
          </div>
        )}
      </div>

      {/* Render Modal */}
      {modalVisible && <Modal />}
    </div>
  );
};

export default ManageProperty;
