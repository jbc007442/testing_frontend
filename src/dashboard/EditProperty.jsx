// UpdateProperty.jsx
import {
  Check,
  SquareMinus,
  SquarePlus,
  Crown,
  Image,
  Video,
  FileText,
  Layout,
  Home,
  IndianRupee,
  Link,
  Type,
  Tags,
  Code,
  Tag,
  Calendar,
  BadgeCheck,
  MapPin,
  Map,
  Search,
  Ruler,
  Trash2,
  Plus,
  MessageSquare,
  HelpCircle,
  CheckCircle,
  Pin,
  Star,
  Edit,
  Youtube,
  Edit3,
  ChevronDown,
  CreditCard,
  Building2,
  Settings,
  Layers,
  User,
  Info,
  Users,
} from "lucide-react";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// import { getPropertyById, updateProperty } from "@/redux/user/propertySlice";
import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";
import {
  GoogleMap,
  MarkerF,
  InfoWindowF,
  useJsApiLoader,
  Autocomplete,
} from "@react-google-maps/api";
import { Upload, Button, } from "antd";
// import { Upload, Button, } from "../component/button/Button";
import { UploadOutlined } from "@ant-design/icons";
// import { UploadOutlined } from "lucide-react";
import {
  getPropertyByIdAndType,
  updateProperty,
} from "../redux/user/propertySlice";
const apiUrl = "http://localhost:5000";

// ... [rest of your imports and helper functions remain unchanged]

// Styling for the map container
const containerStyle = {
  width: "100%",
  height: "320px",
};

// Default center position of the map
const center = {
  lat: 28.4177,
  lng: 77.0359,
};

const EditProperty = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id, type } = useParams(); // Extract both id and type from URL

  // Access loading, success, and error from Redux store
  const { loading, error, success, property } = useSelector(
    (state) => state.property
  );

  // Fetch property details when component mounts
  useEffect(() => {
    if (id && type) {
      dispatch(getPropertyByIdAndType(id, type));
    }
  }, [dispatch, id, type]);

  const modules = {
    toolbar: [
      [{ font: [] }, { size: [] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      ["blockquote", "code-block"],
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ list: "ordered" }, { list: "bullet" }, { list: "check" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ align: [] }],
      ["link", "image", "video"],
      ["table"],
      ["clean"],
      ["undo", "redo"],
    ],
    clipboard: {
      matchVisual: false,
    },
  };

  // Separate states for dynamic form fields
  const [highlights, setHighlights] = useState([""]);
  const [locationAdvantages, setLocationAdvantages] = useState([""]);
  const [youtubeIds, setYoutubeIds] = useState([""]);
  const [faqs, setFaqs] = useState([{ question: "", answer: "" }]);
  const [typeBhk, setTypeBhk] = useState([
    { bhktype: "", size: "", price: "" },
  ]);

  // Main form data state
  const [formData, setFormData] = useState({
    propertyname: "",
    prices: "",
    propertytype: "",
    sizes: "",
    sizeunit: "",
    bhk: "",
    sharing: "",
    slug: "",
    configurations: "",
    floors: "",
    minprice: "",
    maxprice: "",
    floor: "",
    status: "",
    role: "",
    pricingdetails: "",
    towers: "",
    reraid: "",
    possession: "",
    totalprojectarea: "",
    metatitle: "",
    metakeywords: "",
    metadesc: "",
    metaschema: "",
    canonical: "",
    summary: "",
    address: "",
    longitude: "",
    latitude: "",
    city: "",
    maplocation: "",
    description: "",
  });

  const [propertyImages, setPropertyImages] = useState([]);
  const [amenitiesImages, setAmenitiesImages] = useState([]);
  const [bannerImages, setBannerImages] = useState([]);
  const [builderLogo, setBuilderLogo] = useState([]);
  const [floorPlan, setFloorPlan] = useState([]);
  const [video, setVideo] = useState([]);
  const [brochurePDF, setBrochurePDF] = useState([]);

  // Handlers for Upload components
  const handlePropertyImagesChange = ({ fileList }) => {
    setPropertyImages(fileList);
  };

  const handleAmenitiesImagesChange = ({ fileList }) => {
    setAmenitiesImages(fileList);
  };

  const handleBannerImagesChange = ({ fileList }) => {
    setBannerImages(fileList);
  };

  const handleBuilderLogoChange = ({ fileList }) => {
    setBuilderLogo(fileList.slice(-1));
  };

  const handleFloorPlanChange = ({ fileList }) => {
    setFloorPlan(fileList.slice(-1));
  };

  const handleVideoChange = ({ fileList }) => {
    setVideo(fileList.slice(-1));
  };

  const handleBrochurePDFChange = ({ fileList }) => {
    setBrochurePDF(fileList.slice(-1));
  };

  // Populate formData when property is fetched
  useEffect(() => {
    if (property && property._id === id && property.type === type) {
      // Ensure the fetched property matches the ID
      setFormData({
        propertyname: property.propertyname || "",
        prices: property.prices || "",
        propertytype: property.propertytype || "",
        sizes: property.sizes || "",
        sizeunit: property.sizeunit || "",
        bhk: property.bhk || "",
        sharing: property.sharing || "",
        slug: property.slug || "",
        configurations: property.configurations || "",
        floors: property.floors || "",
        minprice: property.minprice || "",
        maxprice: property.maxprice || "",
        floor: property.floor || "",
        status: property.status || "",
        role: property.role || "",
        pricingdetails: property.pricingdetails || "",
        towers: property.towers || "",
        reraid: property.reraid || "",
        possession: property.possession || "",
        totalprojectarea: property.totalprojectarea || "",
        metatitle: property.metatitle || "",
        metakeywords: property.metakeywords || "",
        metadesc: property.metadesc || "",
        metaschema: property.metaschema || "",
        canonical: property.canonical || "",
        summary: property.summary || "",
        images: [], // Files cannot be pre-populated
        amenitiesimg: [],
        bannerimg: [],
        builderlogo: null,
        floorplan: null,
        sitemap: null,
        siteplan: null,
        video: null,
        brochurepdf: null,
        address: property.address || "",
        longitude: property.longitude || "",
        latitude: property.latitude || "",
        city: property.city || "",
        maplocation: property.maplocation || "",
        description: property.description || "",
      });

      // Initialize media states with existing files
      if (property.images && property.images.length > 0) {
        setPropertyImages(
          property.images.map((img, index) => ({
            uid: `existing-image-${index}`,
            name: typeof img === "string" ? img : img.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof img === "string" ? img : img.filename
            }`,
          }))
        );
      }

      if (property.amenitiesimg && property.amenitiesimg.length > 0) {
        setAmenitiesImages(
          property.amenitiesimg.map((img, index) => ({
            uid: `existing-amenity-${index}`,
            name: typeof img === "string" ? img : img.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof img === "string" ? img : img.filename
            }`,
          }))
        );
      }

      if (property.bannerimg && property.bannerimg.length > 0) {
        setBannerImages(
          property.bannerimg.map((img, index) => ({
            uid: `existing-banner-${index}`,
            name: typeof img === "string" ? img : img.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof img === "string" ? img : img.filename
            }`,
          }))
        );
      }

      if (property.builderlogo) {
        setBuilderLogo([
          {
            uid: "existing-builderlogo",
            name:
              typeof property.builderlogo === "string"
                ? property.builderlogo
                : property.builderlogo.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof property.builderlogo === "string"
                ? property.builderlogo
                : property.builderlogo.filename
            }`,
          },
        ]);
      }

      if (property.floorplan) {
        setFloorPlan([
          {
            uid: "existing-floorplan",
            name:
              typeof property.floorplan === "string"
                ? property.floorplan
                : property.floorplan.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof property.floorplan === "string"
                ? property.floorplan
                : property.floorplan.filename
            }`,
          },
        ]);
      }

      if (property.video) {
        setVideo([
          {
            uid: "existing-video",
            name:
              typeof property.video === "string"
                ? property.video
                : property.video.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof property.video === "string"
                ? property.video
                : property.video.filename
            }`,
          },
        ]);
      }

      if (property.brochurepdf) {
        setBrochurePDF([
          {
            uid: "existing-brochurepdf",
            name:
              typeof property.brochurepdf === "string"
                ? property.brochurepdf
                : property.brochurepdf.filename,
            status: "done",
            url: `${apiUrl}/public/uploads/${
              typeof property.brochurepdf === "string"
                ? property.brochurepdf
                : property.brochurepdf.filename
            }`,
          },
        ]);
      }

      // Initialize dynamic fields if they exist
      setHighlights(property.highlight || [""]);
      setLocationAdvantages(property.locationadvantages || [""]);
      setYoutubeIds(property.youtubeid || [""]);
      setFaqs(property.faq || [{ question: "", answer: "" }]);
      setTypeBhk(property.typebhk || [{ bhktype: "", size: "", price: "" }]);

      // Set selectedLocation from property's latitude and longitude
      if (property.latitude && property.longitude) {
        const lat = parseFloat(property.latitude);
        const lng = parseFloat(property.longitude);
        if (!isNaN(lat) && !isNaN(lng)) {
          setSelectedLocation({ lat, lng });
        }
      }
    }
  }, [property, id, type]);

  // State for user feedback
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle file inputs (multiple files)
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files });
  };

  // Handle single file inputs (like logo, video)
  const handleSingleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  // Functions for Highlights
  const addHighlight = () => {
    setHighlights([...highlights, ""]);
  };

  const removeHighlight = (index) => {
    const newHighlights = [...highlights];
    newHighlights.splice(index, 1);
    setHighlights(newHighlights);
  };

  const handleHighlightChange = (index, value) => {
    const newHighlights = [...highlights];
    newHighlights[index] = value;
    setHighlights(newHighlights);
  };

  // Functions for Location Advantages
  const addLocationAdvantage = () => {
    setLocationAdvantages([...locationAdvantages, ""]);
  };

  const removeLocationAdvantage = (index) => {
    const newLocationAdvantages = [...locationAdvantages];
    newLocationAdvantages.splice(index, 1);
    setLocationAdvantages(newLocationAdvantages);
  };

  const handleLocationAdvantageChange = (index, value) => {
    const newLocationAdvantages = [...locationAdvantages];
    newLocationAdvantages[index] = value;
    setLocationAdvantages(newLocationAdvantages);
  };

  // Functions for YouTube IDs
  const addYoutubeId = () => {
    setYoutubeIds([...youtubeIds, ""]);
  };

  const removeYoutubeId = (index) => {
    const newYoutubeIds = [...youtubeIds];
    newYoutubeIds.splice(index, 1);
    setYoutubeIds(newYoutubeIds);
  };

  const handleYoutubeIdChange = (index, value) => {
    const newYoutubeIds = [...youtubeIds];
    newYoutubeIds[index] = value;
    setYoutubeIds(newYoutubeIds);
  };

  // Functions for FAQ
  const addFaq = () => {
    setFaqs([...faqs, { question: "", answer: "" }]);
  };

  const removeFaq = (index) => {
    const newFaqs = [...faqs];
    newFaqs.splice(index, 1);
    setFaqs(newFaqs);
  };

  const handleFaqChange = (index, field, value) => {
    const newFaqs = [...faqs];
    newFaqs[index][field] = value;
    setFaqs(newFaqs);
  };

  // Functions for Type BHK
  const addTypeBhk = () => {
    setTypeBhk([...typeBhk, { bhktype: "", size: "", price: "" }]);
  };

  const removeTypeBhk = (index) => {
    const newTypeBhk = [...typeBhk];
    newTypeBhk.splice(index, 1);
    setTypeBhk(newTypeBhk);
  };

  const handleTypeBhkChange = (index, field, value) => {
    const newTypeBhk = [...typeBhk];
    newTypeBhk[index][field] = value;
    setTypeBhk(newTypeBhk);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoadingLocal(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      // Create FormData object
      const submissionData = new FormData();

      // Append simple fields
      // Append simple fields from formData (excluding file fields)
      Object.keys(formData).forEach((key) => {
        if (
          key !== "images" &&
          key !== "amenitiesimg" &&
          key !== "bannerimg" &&
          key !== "builderlogo" &&
          key !== "floorplan" &&
          key !== "video" &&
          key !== "brochurepdf"
        ) {
          submissionData.append(key, formData[key]);
        }
      });

      // Append arrays from separate states
      submissionData.append("highlight", JSON.stringify(highlights));
      submissionData.append(
        "locationadvantages",
        JSON.stringify(locationAdvantages)
      );
      submissionData.append("youtubeid", JSON.stringify(youtubeIds));
      submissionData.append("faq", JSON.stringify(faqs));
      submissionData.append("typebhk", JSON.stringify(typeBhk));

      const singleFileFields = [
        "builderlogo",
        "sitemap",
        "siteplan",
        "floorplan",
        "video",
        "brochurepdf",
      ];

      // Function to handle existing and new files
      const appendMedia = (fileList, fileFieldName, existingFieldName) => {
        // Separate existing and new files
        const existingFiles = fileList.filter((file) => !file.originFileObj);
        const newFiles = fileList.filter((file) => file.originFileObj);

        // Extract filenames of existing files
        const existingFileNames = existingFiles.map((file) => file.name);

        if (singleFileFields.includes(fileFieldName)) {
          // For single-file fields, append as a single string
          if (existingFileNames.length > 0) {
            submissionData.append(
              existingFieldName,
              existingFileNames[0] // Only the first file
            );
          }
        } else {
          // For multi-file fields, append as a JSON array
          if (existingFileNames.length > 0) {
            submissionData.append(
              existingFieldName,
              JSON.stringify(existingFileNames)
            );
          }
        }

        // Append new files
        newFiles.forEach((file) => {
          submissionData.append(fileFieldName, file.originFileObj);
        });
      };

      // Append each media type
      appendMedia(propertyImages, "images", "existingImages");
      appendMedia(amenitiesImages, "amenitiesimg", "existingAmenitiesImages");
      appendMedia(bannerImages, "bannerimg", "existingBannerImages");
      appendMedia(builderLogo, "builderlogo", "existingBuilderLogo");
      appendMedia(floorPlan, "floorplan", "existingFloorPlan");
      appendMedia(video, "video", "existingVideo");
      appendMedia(brochurePDF, "brochurepdf", "existingBrochurePDF");

      // Debug: Log FormData entries (for verification)
      for (let pair of submissionData.entries()) {
        if (pair[1] instanceof File) {
          // console.log(`${pair[0]}: [File] ${pair[1].name}`);
        } else {
          // console.log(`${pair[0]}: ${pair[1]}`);
        }
      }

      // Update selectedLocation based on the updated formData
      const lat = parseFloat(formData.latitude);
      const lng = parseFloat(formData.longitude);
      if (!isNaN(lat) && !isNaN(lng)) {
        setSelectedLocation({ lat, lng });
      }

      // Dispatch the updateProperty thunk with correct parameter order
      dispatch(updateProperty(id, type, submissionData));
      navigate("/");

      // Handle success
      setSuccessMsg("Property submitted successfully!");
      setLoadingLocal(false);

      setFormData({
        propertyname: "",
        prices: "",
        deposit: "",
        propertytype: "",
        sizes: "",
        sizeunit: "",
        bhk: "",
        sharing: "",
        slug: "",
        configurations: "",
        floors: "",
        minprice: "",
        maxprice: "",
        floor: "",
        status: "",
        role: "",
        pricingdetails: "",
        towers: "",
        reraid: "",
        possession: "",
        totalprojectarea: "",
        metatitle: "",
        metakeywords: "",
        metadesc: "",
        metaschema: "",
        canonical: "",
        summary: "",
        address: "",
        longitude: "",
        latitude: "",
        city: "",
        maplocation: "",
        description: "",
      });

      setHighlights([""]);
      setLocationAdvantages([""]);
      setYoutubeIds([""]);
      setFaqs([{ question: "", answer: "" }]);
      setTypeBhk([{ bhktype: "", size: "", price: "" }]);

      // Retain existing files in the state (filter out new files)
      setPropertyImages([]);
      setAmenitiesImages([]);
      setBannerImages([]);
      setBuilderLogo([]);
      setFloorPlan([]);
      setVideo([]);
      setBrochurePDF([]);
    } catch (error) {
      console.error("Error submitting property:", error);
      setErrorMsg(
        error.response?.data?.message ||
          "An error occurred while submitting the property."
      );
      setLoadingLocal(false);
    }
  };

  const libraries = ["places", "maps"];
  const API = "AIzaSyBfdgoLME02eXTr7Xl3aVVe2Po2nognRM0"; // Replace with your actual API key

  const { isLoaded, loadError } = useJsApiLoader({
    id: "script-loader", // Use the default ID
    googleMapsApiKey: API, // Update with your API key
    libraries: libraries, // Include all necessary libraries
  });

  const [map, setMap] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [autocomplete, setAutocomplete] = useState(null);
  const mapRef = useRef(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const inputRef = useRef(null);

  const onLoad = React.useCallback(function callback(mapInstance) {
    console.log("Map loaded");
    setMap(mapInstance);
  }, []);

  const onUnmount = useCallback(function callback(mapInstance) {
    setMap(null);
  }, []);

  // Pan the map to the new selected location when it changes
  useEffect(() => {
    if (map && selectedLocation) {
      map.panTo(selectedLocation);
    }
  }, [map, selectedLocation]);

  // Handle the selection of a place from Autocomplete
  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      if (place.geometry) {
        const location = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };
        setSelectedLocation(location);

        const fullAddress = place.formatted_address;
        setFormData((prev) => ({
          ...prev,
          maplocation: fullAddress,
          latitude: location.lat,
          longitude: location.lng,
        }));

        if (inputRef.current) {
          inputRef.current.value = fullAddress;
        }
      }
    }
  };

  // Memoized price options generator
  const generatePriceOptions = useCallback((start, end, step = 1000) => {
    const options = [];
    for (let i = start; i <= end; i += step) {
      options.push({
        value: i.toString(),
        label: `₹${i.toLocaleString()}`,
      });
    }
    return options;
  }, []);

  const priceOptions = useMemo(
    () => ({
      min: generatePriceOptions(1000, 1000000),
      max: generatePriceOptions(1000, 1000000),
    }),
    [generatePriceOptions]
  );

  // Handle API load errors
  if (loadError) {
    return <div>Error loading Google Maps API</div>;
  }

  // Show loading indicator while API is loading
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl">Loading Google Maps...</p>
      </div>
    );
  }

  // Handle loading state from Redux
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl">Loading property details...</p>
      </div>
    );
  }

  // Handle error state from Redux
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="w-[90%] mx-auto mt-10 bg-blue=50 rounded border border-blue-200/50 shadow-lg h-[80vh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-[#fff] text-white py-1 shadow-lg">
          <div className="text-center my-4 relative">
            <div className="absolute inset-0 bg-blue-300/20 blur-2xl transform -skew-y-3"></div>
            <h2 className="text-4xl font-extrabold tracking-wide inline-flex items-center justify-center relative">
              <Crown
                className="w-10 h-10 mr-3 text-blue-900 animate-pulse"
                strokeWidth={1.5}
              />
              <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-blue-600 bg-clip-text text-transparent animate-text">
                Edit Property
              </span>
            </h2>
          </div>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit}>
            {/* General Information Section */}

            <div className="flex items-center space-x-3 my-8 justify-center">
              <Info className="h-6 w-6 text-blue-600" />
              <h2 className="text-4xl font-bold text-gray-800 tracking-wide">
                General Information
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Property Name */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Property Name
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Home
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="propertyname"
                    value={formData.propertyname}
                    onChange={handleChange}
                    placeholder="Enter Property Name"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Prices */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Prices
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <IndianRupee
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="prices"
                    value={formData.prices}
                    onChange={handleChange}
                    placeholder="Enter Prices"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Deposit */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <CreditCard size={20} className="text-blue-500" />
                  Deposit
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="deposit"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    onChange={handleChange} // Using the pre-declared `handleChange`
                  >
                    <option value="" disabled>
                      Select Deposit
                    </option>
                    <option value="1 Month">1 Month </option>
                    <option value="2 Months">2 Months </option>
                    <option value="3 months">3 Months </option>
                    <option value="4 Months">4 Months </option>
                    <option value="5 months">5 Months </option>
                    <option value="6 Months">6 Months </option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <Building2 size={20} className="text-blue-500" />
                  Property Type
                </label>
                <div className="relative">
                  <select
                    name="propertytype"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    value={formData.propertytype}
                    onChange={handleChange} // Keeps the existing function
                  >
                    <option value="" disabled>
                      Select Property Type
                    </option>
                    {type === "pg" ? (
                      <>
                        <option value="coLiving">Co-Living/PG</option>
                        <option value="boyspg">PG for Boys</option>
                        <option value="girlspg">PG for Girls</option>
                      </>
                    ) : (
                      <>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="plot">Plot</option>
                      </>
                    )}
                  </select>

                  {/* Chevron Icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {(type === "sell" || type === "rent") && (
                <>
                  {/* Sizes and Size Unit */}
                  <div className="flex gap-5 flex-wrap lg:flex-nowrap">
                    <div className="flex w-full flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                        Sizes
                      </label>
                      <div className="relative">
                        {/* Icon inside the input */}
                        <Ruler
                          size={18}
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        />
                        {/* Input Field */}
                        <input
                          type="text"
                          name="sizes"
                          value={formData.sizes}
                          onChange={handleChange}
                          placeholder="Enter Sizes"
                          className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-blue-500 transition"
                        />
                      </div>
                    </div>

                    <div className="flex w-full lg:w-40 flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                        Size Unit
                      </label>
                      <div className="relative">
                        {/* Dropdown select */}
                        <select
                          name="sizeunit"
                          className="w-full bg-transparent border-b border-gray-300 p-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                          value={formData.sizeunit}
                          onChange={handleChange} // Using the pre-declared `handleChange`
                        >
                          <option value="" disabled>
                            Select
                          </option>
                          <option value="sqft">Square Feet</option>
                          <option value="sqm">Square Meters</option>
                          <option value="acre">Acres</option>
                          <option value="sqyd">Square Yards</option>
                        </select>

                        {/* Chevron icon */}
                        <ChevronDown
                          size={18}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* BHK */}
                  <div className="flex flex-col w-full">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      <Home className="text-blue-500" size={20} />
                      BHK
                    </label>
                    <div className="relative">
                      {/* Dropdown select */}
                      <select
                        name="bhk"
                        className="w-full bg-transparent border-b border-gray-300 p-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                        value={formData.bhk}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          Select BHK
                        </option>
                        <option value="1 BHK">1 BHK</option>
                        <option value="2 BHK">2 BHK</option>
                        <option value="2 BHK + 1">2 BHK + 1</option>
                        <option value="3 BHK">3 BHK</option>
                        <option value="3 BHK + 1">3 BHK + 1</option>
                        <option value="4 BHK">4 BHK</option>
                        <option value="4 BHK + 1">4 BHK + 1</option>
                        <option value="5 BHK">5 BHK</option>
                        <option value="5 BHK + 1">5 BHK + 1</option>
                        <option value="6 BHK">6 BHK</option>
                        <option value="6 BHK + 1">6 BHK + 1</option>
                        <option value="7 BHK">7 BHK</option>
                        <option value="7 BHK + 1">7 BHK + 1</option>
                        <option value="8 BHK">8 BHK</option>
                        <option value="8 BHK + 1">8 BHK + 1</option>
                      </select>

                      {/* Chevron icon */}
                      <ChevronDown
                        size={18}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Sharing */}
              {type === "pg" && (
                <>
                  <div className="flex flex-col">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      <Users size={20} className="text-blue-500" />
                      Sharing
                    </label>
                    <div className="relative">
                      <select
                        name="sharing"
                        className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                        value={formData.sharing}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          Select Sharing
                        </option>
                        <option value="singlesharing">Single Sharing</option>
                        <option value="doublesharing">Double Sharing</option>
                        <option value="triplesharing">Triple Sharing</option>
                      </select>

                      {/* Chevron Icon */}
                      <ChevronDown
                        size={18}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Configurations */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <Settings className="text-blue-500" size={20} />
                  Configurations
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="configurations"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    value={formData.configurations}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Configuration
                    </option>
                    <option value="semifurnished">Semi Furnished</option>
                    <option value="fullyfurnished">Fully Furnished</option>
                    <option value="unfurnished">Un Furnished</option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Floors */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <Layers className="text-blue-500" size={20} />
                  Total Floors
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="floors"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    value={formData.floors}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Floors
                    </option>
                    <option value="1 Floors">1 Floor</option>
                    <option value="2 Floors">2 Floors</option>
                    <option value="3 Floors">3 Floors</option>
                    <option value="4 Floors">4 Floors</option>
                    <option value="5 Floors">5 Floors</option>
                    <option value="6 Floors">6 Floors</option>
                    <option value="7 Floors">7 Floors</option>
                    <option value="8 Floors">8 Floors</option>
                    <option value="9 Floors">9 Floors</option>
                    <option value="10 Floors">10 Floors</option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Min Price */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <IndianRupee className="text-blue-500" size={20} />
                  Min Price
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="minprice"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    value={formData.minprice}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Min Price
                    </option>
                    {priceOptions.min.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Max Price */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <IndianRupee className="text-blue-500" size={20} />
                  Max Price
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="maxprice"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    value={formData.maxprice}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Max Price
                    </option>
                    {priceOptions.max.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* floor */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <Building2 className="text-blue-500" size={20} />
                  Floor
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="floor"
                    className="w-full bg-transparent border-b border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-blue-500 appearance-none transition"
                    value={formData.floor}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Floor
                    </option>
                    <option value="1st floor">1st Floor</option>
                    <option value="2nd floor">2nd Floor</option>
                    <option value="3rd floor">3rd Floor</option>
                    <option value="4th floor">4th Floor</option>
                    <option value="5th floor">5th Floor</option>
                    <option value="6th floor">6th Floor</option>
                    <option value="7th floor">7th Floor</option>
                    <option value="8th floor">8th Floor</option>
                    <option value="9th floor">9th Floor</option>
                    <option value="10th floor">10th Floor</option>
                    <option value="11th floor">11th Floor</option>
                    <option value="12th floor">12th Floor</option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Status */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <CheckCircle className="text-green-500" size={20} />
                  Status
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="status"
                    className="w-full bg-transparent border-b border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-0 appearance-none transition"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Status
                    </option>
                    <option value="readyToMove">Ready to Move</option>
                    <option value="underConstruction">
                      Under Construction
                    </option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={20}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Role */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <User className="text-purple-500" size={20} />
                  Role
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="role"
                    className="w-full bg-transparent border-b border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-0 appearance-none transition"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select Role
                    </option>
                    <option value="broker">Broker</option>
                    <option value="builder">Builder</option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={20}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {(type === "sell" || type === "rent") && (
                <>
                  {/* Pricing Details */}
                  <div className="flex flex-col w-full">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      <Tag className="text-blue-500" size={20} />
                      Pricing Details
                    </label>
                    <div className="relative">
                      {/* Dropdown select */}
                      <select
                        name="pricingdetails"
                        className="w-full bg-transparent border-b border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-0 appearance-none transition"
                        value={formData.pricingdetails}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          Select Pricing Details
                        </option>
                        <option value="basic">Basic</option>
                        <option value="premium">Premium</option>
                      </select>

                      {/* Chevron icon */}
                      <ChevronDown
                        size={20}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Towers */}
                  <div className="flex flex-col w-full">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      <Building2 className="text-blue-500" size={20} />
                      Towers
                    </label>
                    <div className="relative">
                      {/* Dropdown select */}
                      <select
                        name="towers"
                        className="w-full bg-transparent border-b border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-0 appearance-none transition"
                        value={formData.towers}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          Select Towers
                        </option>
                        <option value="1">1 Tower</option>
                        <option value="2">2 Towers</option>
                        <option value="3">3 Towers</option>
                        <option value="4">4 Towers</option>
                        <option value="5">5 Towers</option>
                        <option value="6">6 Towers</option>
                        <option value="7">7 Towers</option>
                        <option value="8">8 Towers</option>
                      </select>

                      {/* Chevron icon */}
                      <ChevronDown
                        size={20}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* RERA ID */}
                  <div className="flex flex-col">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      RERA ID
                    </label>
                    <div className="relative">
                      {/* Icon inside the input */}
                      <BadgeCheck
                        size={18}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="reraid"
                        value={formData.reraid}
                        onChange={handleChange}
                        placeholder="Enter RERA ID"
                        className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-green-500 transition"
                      />
                    </div>
                  </div>

                  {/* Possessions */}
                  <div className="flex flex-col">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      Possession
                    </label>
                    <div className="relative">
                      {/* Icon inside the input */}
                      <Calendar
                        size={18}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="possession"
                        value={formData.possession}
                        onChange={handleChange}
                        placeholder="Enter Possession Date"
                        className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-indigo-500 transition"
                      />
                    </div>
                  </div>

                  {/* Total Project Area */}
                  <div className="flex flex-col">
                    <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                      Total Project Area
                    </label>
                    <div className="relative">
                      {/* Icon inside the input */}
                      <MapPin
                        size={18}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="totalprojectarea"
                        value={formData.totalprojectarea}
                        onChange={handleChange}
                        placeholder="Enter Total Project Area"
                        className="w-full bg-transparent border-b border-blue-500 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-blue-500 transition"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Slug */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Slug
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Link
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="Enter Slug"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-purple-500 transition"
                  />
                </div>
              </div>

              {/* Meta Title */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Meta Title
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Type
                    size={18}
                    className="absolute left-3 top-1/2 transform  -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="metatitle"
                    value={formData.metatitle}
                    onChange={handleChange}
                    placeholder="Enter Meta Title"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Meta Keywords */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Meta Keywords
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Tag
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="metakeywords"
                    value={formData.metakeywords}
                    onChange={handleChange}
                    placeholder="Enter Meta Keywords"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              {/* Meta Description */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Meta Keywords
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Tags
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="metakeywords"
                    value={formData.metakeywords}
                    onChange={handleChange}
                    placeholder="Enter Meta Keywords"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-purple-500 transition"
                  />
                </div>
              </div>

              {/* Meta Schema */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Meta Schema
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Code
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="metaschema"
                    value={formData.metaschema}
                    onChange={handleChange}
                    placeholder="Enter Meta Schema"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Canonical */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Canonical
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Link
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="canonical"
                    value={formData.canonical}
                    onChange={handleChange}
                    placeholder="Enter Canonical URL"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="hidden">
                <div className="flex flex-col lg:col-span-2">
                  <label className="text-lg font-medium mb-2 text-gray-700">
                    Summary
                  </label>
                  <textarea
                    name="summary"
                    placeholder="Enter Summary"
                    value={formData.summary}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Images, PDF, Video Section */}

            <h2 className="text-3xl font-semibold my-8 text-gray-800 text-center">
              Images, PDF, Video
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {/* Property Images */}
              <div className="flex flex-col p-6 border-dotted border-2 border-blue-300 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
                <label className="flex items-center text-lg font-semibold mb-2 text-gray-800">
                  <Image className="w-5 h-5 mr-2 text-blue-500" />
                  Property Images
                </label>
                <Upload
                  listType="picture-card"
                  accept="image/*"
                  multiple
                  beforeUpload={() => false}
                  fileList={propertyImages}
                  onChange={handlePropertyImagesChange}
                  onRemove={(file) => {
                    setPropertyImages((prev) =>
                      prev.filter((f) => f.uid !== file.uid)
                    );
                  }}
                >
                  <Button
                    icon={<UploadOutlined />}
                    className="flex items-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  ></Button>
                </Upload>
              </div>

              {/* Amenities Images */}
              <div className="flex flex-col p-6 border-dotted border-2 border-blue-300 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
                <label className="flex items-center text-lg font-semibold mb-2 text-gray-800">
                  <Layout className="w-5 h-5 mr-2 text-blue-500" />
                  Amenities Images
                </label>
                <Upload
                  listType="picture-card"
                  multiple
                  accept="image/*"
                  beforeUpload={() => false}
                  fileList={amenitiesImages}
                  onChange={handleAmenitiesImagesChange}
                  onRemove={(file) => {
                    setAmenitiesImages((prev) =>
                      prev.filter((f) => f.uid !== file.uid)
                    );
                  }}
                >
                  <Button
                    icon={<UploadOutlined />}
                    className="flex items-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  ></Button>
                </Upload>
              </div>

              {/* Banner Images */}
              <div className="flex flex-col p-6 border-dotted border-2 border-blue-300 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
                <label className="flex items-center text-lg font-semibold mb-2 text-gray-800">
                  <Image className="w-5 h-5 mr-2 text-blue-500" />
                  Banner Images
                </label>
                <Upload
                  listType="picture-card"
                  multiple
                  accept="image/*"
                  beforeUpload={() => false}
                  fileList={bannerImages}
                  onChange={handleBannerImagesChange}
                  onRemove={(file) => {
                    setBannerImages((prev) =>
                      prev.filter((f) => f.uid !== file.uid)
                    );
                  }}
                >
                  <Button
                    icon={<UploadOutlined />}
                    className="flex items-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  ></Button>
                </Upload>
              </div>

              {/* Floor Plan */}
              <div className="flex flex-col p-6 border-dotted border-2 border-blue-300 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
                <label className="flex items-center text-lg font-semibold mb-2 text-gray-800">
                  <Layout className="w-5 h-5 mr-2 text-blue-500" />
                  Floor Plan
                </label>
                <Upload
                  listType="picture-card"
                  accept="image/*"
                  beforeUpload={() => false}
                  fileList={floorPlan}
                  onChange={handleFloorPlanChange}
                  onRemove={() => setFloorPlan([])}
                >
                  <Button
                    icon={<UploadOutlined />}
                    className="flex items-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  ></Button>
                </Upload>
              </div>

              {/* Property Video */}
              <div className="flex flex-col p-6 border-dotted border-2 border-blue-300 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
                <label className="flex items-center text-lg font-semibold mb-2 text-gray-800">
                  <Video className="w-5 h-5 mr-2 text-blue-500" />
                  Property Video
                </label>
                <Upload
                  listType="picture-card"
                  beforeUpload={() => false}
                  accept="video/*"
                  fileList={video}
                  onChange={handleVideoChange}
                  onRemove={() => setVideo([])}
                >
                  <Button
                    icon={<UploadOutlined />}
                    className="flex items-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  ></Button>
                </Upload>
              </div>

              {/* Brochure PDF */}
              <div className="flex flex-col p-6 border-dotted border-2 border-blue-300 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:shadow-2xl transition-all duration-300">
                <label className="flex items-center text-lg font-semibold mb-2 text-gray-800">
                  <FileText className="w-5 h-5 mr-2 text-blue-500" />
                  Brochure PDF
                </label>
                <Upload
                  listType="picture-card"
                  beforeUpload={() => false}
                  accept="application/pdf"
                  fileList={brochurePDF}
                  onChange={handleBrochurePDFChange}
                  onRemove={() => setBrochurePDF([])}
                >
                  <Button
                    icon={<UploadOutlined />}
                    className="flex items-center gap-2 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  ></Button>
                </Upload>
              </div>
            </div>

            {(type === "sell" || type === "rent") && (
              <>
                {/* BHK Details Section */}
                <h2 className="text-2xl font-semibold my-8 text-gray-800">
                  BHK Details
                </h2>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="flex flex-col lg:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                        <Layout className="text-blue-500" size={22} />
                        Type BHK
                      </label>
                      <button
                        type="button"
                        onClick={addTypeBhk}
                        className=" bg-gray-50 text-gray-700 border border-gray-300 p-3 rounded-full hover:bg-gray-100 shadow-sm transition"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    {typeBhk.map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-wrap lg:flex-nowrap items-center gap-3 mb-4"
                      >
                        <div className="relative flex-1">
                          <Tag
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={18}
                          />
                          <input
                            type="text"
                            value={item.bhktype}
                            onChange={(e) =>
                              handleTypeBhkChange(
                                index,
                                "bhktype",
                                e.target.value
                              )
                            }
                            name={`bhktype-${index}`}
                            placeholder="Enter BHK Type"
                            className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                          />
                        </div>
                        <div className="relative flex-1">
                          <Ruler
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={18}
                          />
                          <input
                            type="text"
                            value={item.size}
                            onChange={(e) =>
                              handleTypeBhkChange(index, "size", e.target.value)
                            }
                            name={`size-${index}`}
                            placeholder="Enter Size"
                            className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                          />
                        </div>
                        <div className="relative flex-1">
                          <IndianRupee
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={18}
                          />
                          <input
                            type="text"
                            value={item.price}
                            onChange={(e) =>
                              handleTypeBhkChange(
                                index,
                                "price",
                                e.target.value
                              )
                            }
                            name={`price-${index}`}
                            placeholder="Enter Price"
                            className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                          />
                        </div>
                        {typeBhk.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTypeBhk(index)}
                            className="flex items-center justify-center text-red-500 shadow-md transition duration-300 hover:text-red-600 hover:shadow-lg"
                          >
                            <Trash2
                              size={22}
                              className="transition-transform transform hover:scale-110"
                            />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Property Address Section */}

            <h2 className="text-2xl font-semibold my-8 text-gray-800">
              Property Address
            </h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Address */}
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  Address
                </label>
                <div className="relative">
                  {/* Icon inside the input */}
                  <Map
                    size={18}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  {/* Input Field */}
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter Address"
                    className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Longitude */}
              <div className="hidden">
                <div className="flex flex-col">
                  <label className="text-lg font-medium mb-2 text-gray-700">
                    Longitude
                  </label>
                  <input
                    type="text"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    placeholder="Enter Longitude"
                    className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>

              {/* Latitude */}
              <div className="hidden">
                <div className="flex flex-col">
                  <label className="text-lg font-medium mb-2 text-gray-700">
                    Latitude
                  </label>
                  <input
                    type="text"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    placeholder="Enter Latitude"
                    className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>

              {/* City */}
              <div className="flex flex-col w-full">
                <label className="text-lg font-medium mb-2 text-gray-800 flex items-center gap-2">
                  <MapPin className="text-blue-500" size={20} />
                  City
                </label>
                <div className="relative">
                  {/* Dropdown select */}
                  <select
                    name="city"
                    className="w-full bg-transparent border-b border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-0 appearance-none transition"
                    value={formData.city}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select City
                    </option>
                    <option value="Gurugram">Gurugram</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Noida">Noida</option>
                  </select>

                  {/* Chevron icon */}
                  <ChevronDown
                    size={20}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Map Location */}
              <div className="flex flex-col lg:col-span-2">
                <label className="text-lg font-medium mb-2 text-gray-700">
                  Map Location
                </label>
                <div>
                  {/* Autocomplete input field */}
                  <div className="w-full mb-5">
                    {isLoaded && (
                      <Autocomplete
                        onLoad={(autoC) => setAutocomplete(autoC)}
                        onPlaceChanged={onPlaceChanged}
                      >
                        <div className="relative">
                          {/* Icon inside the input */}
                          <Search
                            size={18}
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          />
                          {/* Input Field */}
                          <input
                            type="text"
                            ref={inputRef}
                            placeholder="Search for a place"
                            className="w-full bg-transparent border-b border-gray-300 pl-10 pr-3 py-2 text-gray-700 placeholder-gray-400 shadow-none focus:outline-none focus:ring-0 focus:border-blue-500 transition"
                          />
                        </div>
                      </Autocomplete>
                    )}
                  </div>
                  <input type="text" name="latitude" hidden />
                  <input type="text" name="longitude" hidden />

                  {isLoaded ? (
                    <GoogleMap
                      mapContainerStyle={containerStyle}
                      center={selectedLocation || center}
                      zoom={10}
                      onLoad={onLoad}
                      onUnmount={onUnmount}
                      ref={mapRef}
                    >
                      {selectedLocation && (
                        <MarkerF
                          position={selectedLocation}
                          onClick={() =>
                            console.log("Marker clicked", selectedLocation)
                          }
                        />
                      )}

                      {selectedProperty && (
                        <InfoWindowF
                          position={selectedProperty.position}
                          onCloseClick={() => setSelectedProperty(null)}
                        >
                          <div>{property.maplocation}</div>
                        </InfoWindowF>
                      )}
                    </GoogleMap>
                  ) : (
                    <div>Loading...</div>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Information Section */}

            <h2 className="text-2xl font-semibold my-8 text-gray-800">
              Additional Information
            </h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* FAQ */}
              <div className="flex flex-col lg:col-span-2 border p-5 rounded-lg border-gray-200 shadow-md bg-gradient-to-r from-gray-50 to-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <label className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <MessageSquare className="text-blue-600" size={22} />
                    FAQ
                  </label>
                  <button
                    type="button"
                    onClick={addFaq}
                    className="flex items-center justify-center bg-gray-50 text-gray-700 p-3 rounded-full border border-gray-300 hover:bg-gradient-to-r hover:from-green-100 hover:to-green-200 hover:border-green-500 hover:text-green-600 shadow-md hover:shadow-lg transition duration-300"
                  >
                    <Plus
                      size={24}
                      className="transition-transform transform hover:scale-110"
                    />
                  </button>
                </div>
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap lg:flex-nowrap items-center gap-4 mb-4 bg-white p-4 rounded-lg border border-gray-300 shadow-sm hover:shadow-lg transition duration-200"
                  >
                    <div className="relative flex-1">
                      <HelpCircle
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        size={20}
                      />
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) =>
                          handleFaqChange(index, "question", e.target.value)
                        }
                        name={`faq-question-${index}`}
                        placeholder="Enter a question"
                        className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>
                    <div className="relative flex-1">
                      <CheckCircle
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        size={20}
                      />
                      <input
                        type="text"
                        value={faq.answer}
                        onChange={(e) =>
                          handleFaqChange(index, "answer", e.target.value)
                        }
                        name={`faq-answer-${index}`}
                        placeholder="Enter an answer"
                        className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>
                    {faqs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFaq(index)}
                        className="flex items-center justify-center text-red-500  shadow-md transition duration-300 hover:text-red-600 hover:shadow-lg"
                      >
                        <Trash2
                          size={22}
                          className="transition-transform transform hover:scale-110"
                        />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Location Advantages */}
              <div className="flex flex-col lg:col-span-2 border p-5 rounded-lg border-gray-200 shadow-md bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                    <MapPin className="text-blue-500" size={20} />
                    Location Advantages
                  </label>
                  <button
                    type="button"
                    onClick={addLocationAdvantage}
                    className="flex items-center justify-center bg-gray-200 text-gray-700 p-3 rounded-full border border-gray-300 hover:bg-green-100 hover:border-green-500 hover:text-green-600 shadow-sm transition duration-300"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                {locationAdvantages.map((advantage, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap lg:flex-nowrap items-center gap-3 mb-4 bg-white p-3 rounded-lg border border-gray-200 shadow-sm"
                  >
                    <div className="relative flex-1">
                      <Pin
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        size={18}
                      />
                      <input
                        type="text"
                        value={advantage}
                        onChange={(e) =>
                          handleLocationAdvantageChange(index, e.target.value)
                        }
                        name={`locationAdvantage-${index}`}
                        placeholder="Enter a location advantage"
                        className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>
                    {locationAdvantages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLocationAdvantage(index)}
                        className="flex items-center justify-center text-red-500 shadow-md transition duration-300 hover:text-red-600 hover:shadow-lg"
                      >
                        <Trash2
                          size={22}
                          className="transition-transform transform hover:scale-110"
                        />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="flex flex-col lg:col-span-2 border p-5 rounded-lg border-gray-200 shadow-md bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                    <Star className="text-blue-500" size={20} />
                    Highlights
                  </label>
                  <button
                    type="button"
                    onClick={addHighlight}
                    className="flex items-center justify-center bg-gray-100 text-gray-700 p-3 rounded-full border border-gray-300 hover:bg-green-100 hover:border-green-500 hover:text-green-600 shadow-sm transition duration-200"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap lg:flex-nowrap items-center gap-3 mb-4 bg-white p-3 rounded-lg border border-gray-200 shadow-sm"
                  >
                    <div className="relative flex-1">
                      <Edit
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        size={18}
                      />
                      <input
                        type="text"
                        value={highlight}
                        onChange={(e) =>
                          handleHighlightChange(index, e.target.value)
                        }
                        name={`highlight-${index}`}
                        placeholder="Enter a highlight"
                        className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>
                    {highlights.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeHighlight(index)}
                        className="flex items-center justify-center text-red-500 shadow-md transition duration-300 hover:text-red-600 hover:shadow-lg"
                      >
                        <Trash2
                          size={22}
                          className="transition-transform transform hover:scale-110"
                        />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* YouTube IDs */}
              <div className="flex flex-col lg:col-span-2 border p-5 rounded-lg border-gray-200 shadow-sm bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                    <Youtube className="text-red-500" size={20} />
                    YouTube IDs
                  </label>
                  <button
                    type="button"
                    onClick={addYoutubeId}
                    className="flex items-center justify-center bg-gray-100 text-gray-700 p-3 rounded-full border border-gray-300 hover:bg-green-100 hover:border-green-500 hover:text-green-600 shadow-sm transition duration-200"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                {youtubeIds.map((youtubeId, index) => (
                  <div
                    key={index}
                    className="flex flex-wrap lg:flex-nowrap items-center gap-3 mb-4 bg-white p-3 rounded-lg border border-gray-200 shadow-sm"
                  >
                    <div className="relative flex-1">
                      <Video
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        size={18}
                      />
                      <input
                        type="text"
                        value={youtubeId}
                        onChange={(e) =>
                          handleYoutubeIdChange(index, e.target.value)
                        }
                        name={`youtubeId-${index}`}
                        placeholder="Enter a YouTube video ID"
                        className="w-full border-b border-gray-300 p-3 pl-10 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>
                    {youtubeIds.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeYoutubeId(index)}
                        className="flex items-center justify-center text-red-500 shadow-md transition duration-300 hover:text-red-600 hover:shadow-lg"
                      >
                        <Trash2
                          size={22}
                          className="transition-transform transform hover:scale-110"
                        />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="flex flex-col lg:col-span-2 mb-20 bg-gray-50 p-5 rounded-lg border border-gray-200 shadow-md">
                <label className="text-lg font-semibold mb-4 text-gray-700 flex items-center gap-2">
                  <Edit3 className="text-blue-500" size={20} />
                  Description
                </label>
                <div className="relative">
                  <ReactQuill
                    value={formData.description}
                    onChange={(content) =>
                      setFormData({ ...formData, description: content })
                    }
                    modules={modules}
                    theme="snow"
                    placeholder="Write something amazing..."
                    className="bg-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition border border-gray-300 max-h-[300px] overflow-auto"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-5 flex justify-start">
              <button
                type="submit"
                className={`flex items-center justify-center gap-2 px-6 py-3 font-bold text-sm rounded-lg border ${
                  loadingLocal
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed border-gray-300"
                    : "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-400 hover:to-blue-500 hover:shadow-lg hover:scale-105 transition-transform duration-300"
                } shadow-sm`}
                disabled={loadingLocal}
              >
                {loadingLocal ? (
                  <svg
                    className="animate-spin h-5 w-5 text-gray-500"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                  </svg>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.88 3.549l2.387 6.6a1 1 0 01-.272 1.056L12 18.651l-6.995-7.447a1 1 0 01-.272-1.056l2.387-6.6A2 2 0 019.875 2h4.25a2 2 0 011.755 1.549z"
                      />
                    </svg>
                    Update Property
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditProperty;
