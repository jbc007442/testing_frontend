import React from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  Navigate,
} from "react-router-dom";
import Home from "./pages/home/Home";
import Contact from "./pages/contactUs/Contact";
import Header from "./component/header/Header";
import Footer from "./component/footer/Footer";
import SignIn from "./component/signIn/SignIn";
import SinglePropertyRent from "./pages/SingleRentProperty/SinglePropertyRent";
import AboutUs from "./pages/aboutus/AboutUs";
import Testimonial from "./pages/testimonial/Testimonial";
import Faqs from "./pages/Faqs/Faqs";
import PrivacyPolicy from "./pages/privacyPolicy/PrivacyPolicy";
import TermCondition from "./pages/termAndCondition/TermCondition";
import Disclaimer from "./pages/disclaimer/Disclaimer";
import Services from "./pages/Plans/Plans";
import ScrollTop from "./component/scrollTop/ScrollTop";
import Agents from "./pages/agents/Agents";
import Plans from "./pages/Plans/Plans";
import Blogs from "./pages/Blogs/Blogs";
import SingleBlog from "./pages/singleblog/SingleBlog";
import Rent from "./pages/rent/Rent";
import Sale from "./pages/sale/Sale";
import Pg from "./pages/pg/Pg";
import SingleSaleProperty from "./pages/singlesaleproperty/SingleSaleProperty";
import SinglePgProperty from "./pages/singlepgproperty/SinglePgProperty";
import AgentListingPage from "./pages/agentlisting/AgentListingPage";
import DashboardLayout from "./dashboard/DashboardLayout";
import PageNot from "./pages/pagenotfound/PageNot";
import PropertyData from "./pages/PropertyData/PropertyData";
import SingleAgent from "./pages/singleAgent/SingleAgent";

const Layout = () => {
  const location = useLocation();

  // Define routes where header and footer should be hidden
  const hideHeaderAndFooterRoutes = [
    "/signin",
    "/dashboard",
    "/dashboard/*",
    "/404",
  ];
  const shouldHideHeaderFooter = hideHeaderAndFooterRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  return (
    <>
      <ScrollTop />
      {/* Conditionally render Header */}
      {!shouldHideHeaderFooter && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/singleagent/:slug" element={<SingleAgent />} />
        <Route path="/agents/:slug" element={<AgentListingPage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<SingleBlog />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/pg" element={<Pg />} />
        <Route path="/rent/:slug" element={<SinglePropertyRent />} />
        <Route path="/sale/:slug" element={<SingleSaleProperty />} />
        <Route path="/pg/:slug" element={<SinglePgProperty />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/term&condition" element={<TermCondition />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/services" element={<Services />} />
        <Route path="/propertyData/:slug" element={<PropertyData />} />

        {/* PageNot for 404 */}
        <Route path="/404" element={<PageNot />} />

        {/* Redirect unmatched routes to 404 */}
        <Route path="*" element={<Navigate to="/404" replace />} />

        {/* Dashboard routes */}
        <Route path="/dashboard/*" element={<DashboardLayout />} />
      </Routes>
      {/* Conditionally render Footer */}
      {!shouldHideHeaderFooter && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};

export default App;
