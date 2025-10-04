import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Dashboard from "./Dashboard";
import PaymentHistory from "./PaymentHistory";
import PostProperty from "./PostProperty";
import ManageProperty from "./ManageProperty";
import AddBlogs from "./AddBlogs";
import AllBlogs from "./AllBlogs";
import EditBlogs from "./EditBlogs";
import Leads from "./Leads";
import Enquiry from "./Enquiry";
import SubUser from "./SubUser";
import Testimonials from "./Testimonials";
import EditProperty from "./EditProperty";
import {
  BarChart3,
  CreditCard,
  Plus,
  FileText,
  BookOpen,
  MessageSquare,
  TrendingUp,
  ClipboardList,
  Users,
} from "lucide-react";

const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toggle the dark mode class on the body element
  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const navigation = [
    { name: "Dashboard", icon: BarChart3, path: "" },
    { name: "Payment History", icon: CreditCard, path: "PaymentHistory" },
    { name: "Post Property", icon: Plus, path: "PostProperty" },
    { name: "Manage Property", icon: Plus, path: "ManageProperty" },
    {
      name: "Blogs",
      icon: FileText,
      subItems: [
        { name: "Add Blogs", icon: Plus, path: "AddBlogs" },
        { name: "All Blogs", icon: BookOpen, path: "AllBlogs" },
      ],
    },
    { name: "Testimonials", icon: MessageSquare, path: "Testimonials" },
    { name: "Leads", icon: TrendingUp, path: "leads" },
    { name: "Enquiry", icon: ClipboardList, path: "enquiry" },
    { name: "SubUser", icon: Users, path: "subusers" },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDarkMode ? "bg-gray-900 text-gray-200" : "bg-white text-gray-800"
      }`}
    >
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <Sidebar
        navigation={navigation}
        isSidebarCollapsed={isSidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      <main
        className={`transition-all duration-300 ${
          isSidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        <Header
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          isMobileMenuOpen={isMobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <Routes>
          <Route index element={<Dashboard isDarkMode={isDarkMode} />} />
          <Route path="PaymentHistory" element={<PaymentHistory />} />
          <Route path="PostProperty" element={<PostProperty />} />
          <Route path="ManageProperty" element={<ManageProperty isDarkMode={isDarkMode}/>} />
          <Route path="AddBlogs" element={<AddBlogs />} />
          <Route path="AllBlogs" element={<AllBlogs />} />
          <Route path="EditBlogs/:id" element={<EditBlogs />} />
          <Route path="leads" element={<Leads />} />
          <Route path="enquiry" element={<Enquiry />} />
          <Route path="Testimonials" element={<Testimonials />} />
          <Route path="subusers" element={<SubUser />} />
          <Route path="editproperty/:id/:type" element={<EditProperty/>}/>
        </Routes>
      </main>
    </div>
  );
};

export default DashboardLayout;
