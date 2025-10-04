import {
  Check,
  SquareMinus,
  Upload,
  ArrowRight,
  ArrowLeft,
  Home,
  Building2,
  MapPin,
  FileText,
  CheckSquare,
  Loader2,
  AlertCircle,
  Image,
  CheckCircle,
  IndianRupee,
  Banknote,
  ChevronDown,
  Ruler,
  Box,
  User,
  ImagePlus,
  Trash,
  Trash2,
  Video,
  Plus,
  HelpCircle,
  MessageSquare,
  Star,
  Youtube,
  Bed,
  Info,
  List,
  Eye,
} from "lucide-react";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addProperty } from "../redux/user/propertySlice";
import { Link, useNavigate } from "react-router-dom";
import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";
import {
  GoogleMap,
  MarkerF,
  InfoWindowF,
  useJsApiLoader,
  Autocomplete,
} from "@react-google-maps/api";
import logo from "../assets/logo/logo.png";
import { NavLink } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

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

// Helper function to slugify the property name
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
};

const defaultFAQs = [
  {
    question: `What is the monthly rent/PG fee?`,
    answer: `The monthly rent/fee for this property is specified on the listing. Please refer to the property details or fill the contact form to get in touch directly with the broker.`,
  },
  {
    question: `What is the security deposit amount?`,
    answer: `The security deposit varies from property to property. Typically, it's equivalent to 1-3 months of rent/PG fees, but this may differ depending on the landlord or broker's terms.`,
  },
  {
    question: `Is the rent/PG fee negotiable?`,
    answer: `The rent/PG fee may be negotiable depending on the property owner or broker. Please fill the contact form to get in touch with them directly to discuss possible terms.`,
  },
  {
    question: `Are utilities included in the rent/PG fee?`,
    answer: `Utilities (water, electricity, Wi-Fi, etc.) may or may not be included in the rent/PG fee. Refer to the listing for specific details, or confirm with the broker/owner.`,
  },
  {
    question: `What is the minimum lock-in period/tenure?`,
    answer: `The minimum lock-in period or tenure for this property depends on the agreement set by the owner. Common durations range from 6 to 12 months for rentals, while PG accommodations may have shorter durations.`,
  },
  {
    question: `Are there any additional maintenance charges?`,
    answer: `In some cases, tenants are  to pay monthly maintenance charges in addition to rent. Please check the property details or consult with the owner/broker. You can directly contact the broker after filling the form.`,
  },
  {
    question: `What amenities are available?`,
    answer: `Please refer to the property details for the complete list.`,
  },
  {
    question: `Is this property fully/semi/unfurnished?`,
    answer: `Furnishings may include beds, wardrobes, kitchen appliances, etc. For more details, please check the property description.`,
  },
  {
    question: `Are pets allowed?`,
    answer: `Pet policies vary between properties. Some may allow pets, while others may not. Please confirm with the owner or broker for the specific pet policy.`,
  },
  {
    question: `Is there parking available?`,
    answer: `Parking availability depends on the property. If mentioned, the property may offer dedicated parking or street parking. Please verify with the owner or broker beforehand.`,
  },
  {
    question: ` What is the process for moving in?`,
    answer: `The move-in process typically involves signing a rental agreement, paying the security deposit, and the first month's rent. `,
  },
  {
    question: `How is the maintenance and cleaning handled?`,
    answer: `For rentals, tenants are usually responsible for cleaning and minor maintenance unless otherwise stated. For PGs, regular cleaning and maintenance services are often provided, but it's best to confirm with the property owner.`,
  },
  {
    question: `What documents are  for rental/PG registration?`,
    answer: `Typically, you will need a valid government ID, proof of employment or income, and passport-size photos. Additional documents may include a rental agreement or security deposit receipt, depending on the owner's policies.`,
  },
  {
    question: `Is there a refund policy for the security deposit?`,
    answer: `Security deposits are usually refundable at the end of the tenancy, provided there is no damage to the property. The terms for deductions or returns are stated in the rental agreement. For PGs, it may vary based on the owner's terms.`,
  },
  {
    question: `What is the notice period for vacating the property?`,
    answer: `The notice period varies, but most properties require 1 to 3 months' notice before vacating. Please check the rental/PG agreement for specific terms.`,
  },
];

const PostSale = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // State to keep track if a unique suffix has been appended
  const [slugSuffix, setSlugSuffix] = useState("");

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
    // table: true,
    // tableUI: true,
  };

  // Separate states for dynamic form fields
  const [highlights, setHighlights] = useState([""]);
  const [locationAdvantages, setLocationAdvantages] = useState([""]);
  const [youtubeIds, setYoutubeIds] = useState([""]);
  const [faqs, setFaqs] = useState(defaultFAQs);
  const [typeBhk, setTypeBhk] = useState([
    { bhktype: "", size: "", price: "" },
  ]);

  // Main form data state
  const [formData, setFormData] = useState({
    type: "sell",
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
    images: [],
    amenitiesimg: [],
    bannerimg: [],
    builderlogo: null,
    floorplan: null,
    sitemap: null,
    siteplan: null,
    video: null,
    brochurepdf: null,
    address: "",
    longitude: "",
    latitude: "",
    city: "",
    maplocation: "",
    description: "",
  });

  // State for user feedback
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [step, setStep] = useState(1);
  const [agreed, setAgreed] = useState(false);

  // States for image previews
  const [propertyImagePreviews, setPropertyImagePreviews] = useState([]);
  const [amenitiesImagePreviews, setAmenitiesImagePreviews] = useState([]);
  const [bannerImagePreviews, setBannerImagePreviews] = useState([]);
  const [builderLogoPreview, setBuilderLogoPreview] = useState(null);
  const [floorPlanPreview, setFloorPlanPreview] = useState(null);
  const [siteMapPreview, setSiteMapPreview] = useState(null);
  const [sitePlanPreview, setSitePlanPreview] = useState(null);
  const [brochurePDFPreview, setBrochurePDFPreview] = useState(null);
  const [brochurePDFPreviewName, setBrochurePDFPreviewName] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  // State for validation errors
  const [errors, setErrors] = useState({});

  const handleNextStep = () => {
    const currentStepErrors = validateStep(step);
    if (Object.keys(currentStepErrors).length === 0) {
      if (step < 5) {
        setStep(step + 1);
        setErrors({});
      }
    } else {
      setErrors(currentStepErrors);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
    setErrors({});
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error for the field
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Handle file inputs (multiple files)
  const handleFileChange = (e) => {
    const { name, files } = e.target;

    // Exit if no files are selected
    if (!files.length) return;

    // Convert FileList to an array for easier processing
    const newFiles = Array.from(files);

    // Update formData with selected files, appending new files if they already exist
    setFormData((prevData) => ({
      ...prevData,
      [name]: [...(prevData[name] || []), ...newFiles],
    }));

    // Clear any existing error for this field
    setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));

    // Generate new previews for selected files
    const newFilePreviews = newFiles.map((file) => URL.createObjectURL(file));

    // Update the appropriate preview state based on the input name
    if (name === "images") {
      setPropertyImagePreviews((prev) => [...prev, ...newFilePreviews]);
    } else if (name === "amenitiesimg") {
      setAmenitiesImagePreviews((prev) => [...prev, ...newFilePreviews]);
    } else if (name === "bannerimg") {
      setBannerImagePreviews((prev) => [...prev, ...newFilePreviews]);
    }

    // Reset the input field value to allow re-selection of the same files
    e.target.value = null;
  };

  const handleSingleFileChange = (e, fieldConfig) => {
    const { name, files } = e.target;
    const file = files[0];

    if (!file) {
      setErrors((prev) => ({
        ...prev,
        [name]: "File is required.",
      }));
      return;
    }

    const { allowedTypes, setPreview, previewNameSetter, errorMessage } =
      fieldConfig;

    // Check file type
    if (
      allowedTypes &&
      !allowedTypes.some((type) => file.type.startsWith(type))
    ) {
      setErrors((prev) => ({
        ...prev,
        [name]:
          errorMessage ||
          `Please upload a valid ${allowedTypes.join(", ")} file.`,
      }));
      return;
    }

    // Set preview if required
    if (setPreview) {
      const fileUrl = URL.createObjectURL(file);
      setPreview(fileUrl);
    }

    // Set file name if required
    if (previewNameSetter) {
      previewNameSetter(file.name);
    }

    // Clear errors and update form data
    setErrors((prev) => ({ ...prev, [name]: null }));
    setFormData((prev) => ({ ...prev, [name]: file }));
  };

  // Handle Image Deletion
  const handleDeleteImage = (index, category) => {
    if (category === "images") {
      setPropertyImagePreviews((prev) => prev.filter((_, i) => i !== index));
      const updatedFiles = Array.from(formData.images).filter(
        (_, i) => i !== index
      );
      setFormData({ ...formData, images: updatedFiles });
    } else if (category === "amenitiesimg") {
      setAmenitiesImagePreviews((prev) => prev.filter((_, i) => i !== index));
      const updatedFiles = Array.from(formData.amenitiesimg).filter(
        (_, i) => i !== index
      );
      setFormData({ ...formData, amenitiesimg: updatedFiles });
    } else if (category === "bannerimg") {
      setBannerImagePreviews((prev) => prev.filter((_, i) => i !== index));
      const updatedFiles = Array.from(formData.bannerimg).filter(
        (_, i) => i !== index
      );
      setFormData({ ...formData, bannerimg: updatedFiles });
    }
  };
  // Handle single Image Deletion
  const handleDeleteLogo = () => {
    setBuilderLogoPreview(null);
  };

  const handleDeleteFloorPlan = () => {
    setFloorPlanPreview(null);
  };

  const handleDeleteSiteMap = () => {
    setSiteMapPreview(null);
  };

  const handleDeleteSitePlan = () => {
    setSitePlanPreview(null);
  };

  const handleDeleteBrochurePDF = () => {
    if (brochurePDFPreview) {
      URL.revokeObjectURL(brochurePDFPreview); // Clean up URL
    }
    setBrochurePDFPreview(null);
    setBrochurePDFPreviewName(null);
  };

  const handleDeleteVideo = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview); // Clean up URL
    }
    setVideoPreview(null);
  };

  // Clean up the object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      propertyImagePreviews.forEach((url) => URL.revokeObjectURL(url));
      amenitiesImagePreviews.forEach((url) => URL.revokeObjectURL(url));
      bannerImagePreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [propertyImagePreviews, amenitiesImagePreviews, bannerImagePreviews]);

  // Validation function
  const validateStep = (currentStep) => {
    const newErrors = {};

    // Define validation rules per step
    switch (currentStep) {
      case 1:
        // Step 1: General Information
        // if (!formData.propertyname.trim()) {
        //   newErrors.propertyname = "Property name is Required.";
        // }
        // if (!formData.prices.trim()) {
        //   newErrors.prices = "Prices are Required.";
        // }
        // if (!formData.propertytype.trim()) {
        //   newErrors.propertytype = "Property type is Required.";
        // }
        // if (!formData.status.trim()) {
        //   newErrors.status = "Status is Required.";
        // }
        // if (!formData.role.trim()) {
        //   newErrors.role = "Role is Required.";
        // }
        // if (!formData.minprice.trim()) {
        //   newErrors.minprice = "Minimum price is Required.";
        // }
        // if (!formData.maxprice.trim()) {
        //   newErrors.maxprice = "Maximum price is Required.";
        // }
        // Ensure Max Price is greater than Min Price
        // if (
        //   formData.minprice &&
        //   formData.maxprice &&
        //   parseInt(formData.maxprice, 10) <= parseInt(formData.minprice, 10)
        // ) {
        //   newErrors.maxprice =
        //     "Maximum price must be greater than Minimum price.";
        // }
        break;
      case 2:
        // Step 2: Images, PDF, Video
        // if (formData.images.length === 0) {
        //   newErrors.images = "At least one property image is Required.";
        // }
        // if (formData.amenitiesimg.length === 0) {
        //   newErrors.amenitiesimg = "At least one amenities image is Required.";
        // }
        // if (formData.bannerimg.length === 0) {
        //   newErrors.bannerimg = "At least one banner image is  Required.";
        // }
        break;
      case 4:
        // Step 4: Property Address
        // if (!formData.address.trim()) {
        //   newErrors.address = "Address is Required.";
        // }
        // if (!formData.city.trim()) {
        //   newErrors.city = "City is Required.";
        // }
        // if (!formData.maplocation.trim()) {
        //   newErrors.maplocation = "Map location is Required.";
        // }
        break;
      case 6:
        // Step 6: Confirmation
        if (!agreed) {
          newErrors.agreed = "You must agree to the terms and conditions.";
        }
        break;
      default:
        break;
    }

    return newErrors;
  };

  useEffect(() => {
    if (formData.propertyname) {
      // Generate a unique suffix only if it hasn't been set yet
      if (!slugSuffix) {
        const uniqueSuffix = Math.random().toString(36).substring(2, 8); // Generates a 6-character string

        setSlugSuffix(uniqueSuffix);

        const generatedSlug = `${slugify(
          formData.propertyname
        )}-${uniqueSuffix}`;
        setFormData((prev) => ({ ...prev, slug: generatedSlug }));
      } else {
        // If suffix is already set, update the slug accordingly
        const generatedSlug = `${slugify(formData.propertyname)}-${slugSuffix}`;
        setFormData((prev) => ({ ...prev, slug: generatedSlug }));
      }
    } else {
      setFormData((prev) => ({ ...prev, slug: "" }));
      setSlugSuffix("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.propertyname]);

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

    // Final validation before submission
    const allErrors = {
      ...validateStep(1),
      ...validateStep(2),
      ...validateStep(4),
      ...validateStep(6),
    };

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      // Create FormData object
      const submissionData = new FormData();

      // Append simple fields
      Object.keys(formData).forEach((key) => {
        if (
          key !== "images" &&
          key !== "amenitiesimg" &&
          key !== "bannerimg" &&
          key !== "builderlogo" &&
          key !== "floorplan" &&
          key !== "sitemap" &&
          key !== "siteplan" &&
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

      // Append files (multiple)
      if (formData.images.length > 0) {
        Array.from(formData.images).forEach((file, index) => {
          submissionData.append("images", file);
        });
      }

      if (formData.amenitiesimg.length > 0) {
        Array.from(formData.amenitiesimg).forEach((file, index) => {
          submissionData.append("amenitiesimg", file);
        });
      }

      if (formData.bannerimg.length > 0) {
        Array.from(formData.bannerimg).forEach((file, index) => {
          submissionData.append("bannerimg", file);
        });
      }

      // Append single files
      if (formData.builderlogo) {
        submissionData.append("builderlogo", formData.builderlogo);
      }

      if (formData.floorplan) {
        submissionData.append("floorplan", formData.floorplan);
      }

      if (formData.sitemap) {
        submissionData.append("sitemap", formData.sitemap);
      }

      if (formData.siteplan) {
        submissionData.append("siteplan", formData.siteplan);
      }

      if (formData.video) {
        submissionData.append("video", formData.video);
      }

      if (formData.brochurepdf) {
        submissionData.append("brochurepdf", formData.brochurepdf);
      }

      // Append remaining files if any (if you have other file inputs)

      // Make the POST request
      dispatch(addProperty(submissionData));
      navigate("/dashboard/ManageProperty");

      // Handle success
      setSuccessMsg("Property submitted successfully!");
      setLoading(false);

      // Optionally, reset the form
      setFormData({
        type: "sell",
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
        images: [],
        amenitiesimg: [],
        bannerimg: [],
        builderlogo: null,
        floorplan: null,
        sitemap: null,
        siteplan: null,
        video: null,
        brochurepdf: null,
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
      setAgreed(false);
      setErrors({});
    } catch (error) {
      console.error("Error submitting property:", error);
      setErrorMsg(
        error.response?.data?.message ||
          "An error occurred while submitting the property."
      );
      setLoading(false);
    }
  };

  const libraries = ["places", "maps"];
  const API = "AIzaSyBfdgoLME02eXTr7Xl3aVVe2Po2nognRM0";

  const { isLoaded } = useJsApiLoader({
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

  const onLoad = React.useCallback(function callback(map) {
    const bounds = new window.google.maps.LatLngBounds(center);
    map.fitBounds(bounds);
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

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
        map.panTo(location);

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

        // Clear any previous errors related to map location
        setErrors((prev) => ({ ...prev, maplocation: "" }));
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

  // Generate Min Price Options
  const minPriceOptions = useMemo(() => {
    return generatePriceOptions(1000, 1000000, 1000);
  }, [generatePriceOptions]);

  // Generate Max Price Options based on selected Min Price
  const maxPriceOptions = useMemo(() => {
    const minPrice = parseInt(formData.minprice, 10);
    if (isNaN(minPrice)) {
      // If no min price is selected, default to starting from 1000
      return generatePriceOptions(1000, 1000000, 1000);
    }
    // Start Max Price from minPrice + 1000 to ensure it's greater
    return generatePriceOptions(minPrice + 1000, 1000000, 1000);
  }, [formData.minprice, generatePriceOptions]);

  const steps = [
    {
      label: "General Information",
      step: 1,
      icon: Home,
      description: "Basic property details",
    },
    {
      label: "Images & PDF",
      step: 2,
      icon: Image,
      description: "Upload property media",
    },
    {
      label: "BHK Details",
      step: 3,
      icon: Building2,
      description: "Room specifications",
    },
    {
      label: "Property Address",
      step: 4,
      icon: MapPin,
      description: "Location details",
    },
    {
      label: "Additional Information",
      step: 5,
      icon: FileText,
      description: "Extra property features",
    },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [propertyTypeOpen, setPropertyTypeOpen] = useState(false);
  const [sizeUnitOpen, setSizeUnitOpen] = useState(false);
  const [bhkOpen, setBhkOpen] = useState(false);
  const [floorsOpen, setFloorsOpen] = useState(false);
  const [floorOpen, setFloorOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);

  return (
    <>
      {/* <div className="flex justify-start mb-6">
        <NavLink
          to="/dashboard/PostProperty"
          className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 px-6 py-3 rounded-lg shadow hover:shadow-xl hover:from-gray-100 hover:to-gray-200 hover:text-black transition-transform transform "
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-base font-medium tracking-wide">Back</span>
        </NavLink>
      </div> */}
      <div className="flex flex-col md:flex-row w-[90%] mx-auto my-10 border border-gray-200 rounded-lg bg-gray-100 lg:h-[80vh]">
        <div className="w-full md:w-1/4 p-6 border-r border-blue-300 rounded-l-lg shadow-lg transition-shadow duration-300">
          {/* Logo Section */}
          <div className="flex justify-center mb-8">
            <img src={logo} className="h-10 object-contain" alt="Logo" />
          </div>

          {/* Progress Circle */}
          <div className="flex justify-center items-center mb-4 relative">
            <div className="relative">
              <svg
                className="w-20 h-20 transform -rotate-90"
                viewBox="0 0 100 100"
              >
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  strokeWidth="6"
                  className="text-blue-100"
                  fill="none"
                  stroke="currentColor"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray="188.4"
                  strokeDashoffset={`${188.4 - (188.4 * step) / 5}`}
                  className="text-blue-600 transition-all duration-1000 ease-in-out"
                  strokeLinecap="round"
                  stroke="currentColor"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-blue-600">
                  {Math.round((step / 5) * 100)}% {/* Adjusted for 5 steps */}
                </span>
              </div>
            </div>
          </div>

          {/* Steps List */}
          <div className="space-y-2">
            {steps.map((item, index) => {
              let status, statusColor, bgColor, IconComponent;
              const StepIcon = item.icon;

              if (step === item.step) {
                status = "In Progress";
                statusColor = "text-blue-600";
                bgColor = "bg-blue-600";
                IconComponent = Loader2;
              } else if (step > item.step) {
                status = "Completed";
                statusColor = "text-green-600";
                bgColor = "bg-green-600";
                IconComponent = CheckCircle;
              } else {
                status = "Pending";
                statusColor = "text-gray-400";
                bgColor = "bg-blue-300";
                IconComponent = AlertCircle;
              }

              return (
                <div
                  key={index}
                  className={`flex items-start space-x-1 p-3 rounded-lg transition-all duration-300 ${
                    step === item.step ? "bg-blue-50" : ""
                  }`}
                >
                  <div className={`relative`}>
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${bgColor} transition-all duration-300`}
                    >
                      {step === item.step ? (
                        <IconComponent className="text-white w-6 h-6 animate-spin" />
                      ) : (
                        <StepIcon className="text-white w-6 h-6" />
                      )}
                    </div>
                    {index !== steps.length - 1 && (
                      <div
                        className={`absolute left-1/2 top-12 w-0.5 h-8 ${
                          step > item.step ? "bg-green-600" : "bg-gray-200"
                        } transition-all duration-300`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between">
                      <p
                        className={`text-sm font-semibold ${statusColor} transition-all duration-300`}
                      >
                        {item.label}
                      </p>
                      <span
                        className={`text-xs ${statusColor} transition-all duration-300`}
                      >
                        {status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full md:w-3/4 bg-white lg:p-8 border-l border-gray-200 overflow-y-auto">
          <form onSubmit={handleSubmit}>
            {/* General Information Section */}
            {step === 1 && (
              <>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  <Info className="inline-block mr-2 text-primary-500" />
                  General Information
                </h2>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Property Name */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Property Name
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the input */}
                      <Home
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-opacity duration-200 ${
                          formData.propertyname ? "opacity-100" : "opacity-0"
                        }`}
                        size={18}
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="propertyname"
                        value={formData.propertyname}
                        onChange={handleChange}
                        placeholder="Enter Property Name"
                        className={`border-b-2 ${
                          errors.propertyname
                            ? "border-red-500"
                            : "border-blue-400"
                        } bg-white pl-10 py-2
                focus:outline-none focus:border-blue-500 shadow-none transition duration-200 
                w-full text-gray-800 placeholder-gray-500`}
                      />
                    </div>
                    {errors.propertyname && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.propertyname}
                      </span>
                    )}
                  </div>

                  {/* Prices */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Prices
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* IndianRupee Icon inside the input */}
                      <IndianRupee
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-opacity duration-200 ${
                          formData.prices ? "opacity-100" : "opacity-0"
                        }`}
                        size={18}
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="prices"
                        value={formData.prices}
                        onChange={handleChange}
                        placeholder="Enter Prices"
                        className={`border-b-2 ${
                          errors.prices ? "border-red-500" : "border-blue-400"
                        } bg-white pl-10 py-2
                focus:outline-none focus:border-blue-500 shadow-none transition duration-200 
                w-full text-gray-800 placeholder-gray-500`}
                      />
                    </div>
                    {errors.prices && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.prices}
                      </span>
                    )}
                  </div>

                  {/* Deposit */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Deposit
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Banknote Icon inside the dropdown */}
                      <Banknote
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setIsOpen(!isOpen)}
                      >
                        <span>{formData.deposit || "Select Deposit"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {isOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {[
                            "1 Month",
                            "2 Months",
                            "3 Months",
                            "4 Months",
                            "5 Months",
                            "6 Months",
                          ].map((option, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({ ...formData, deposit: option });
                                setIsOpen(false);
                              }}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {errors.deposit && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.deposit}
                      </span>
                    )}
                  </div>

                  {/* Property Type */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Property Type
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <Building2
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setPropertyTypeOpen(!propertyTypeOpen)}
                      >
                        <span>
                          {formData.propertytype || "Select Property Type"}
                        </span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            propertyTypeOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {propertyTypeOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {["Residential", "Commercial", "Plot"].map(
                            (type, index) => (
                              <div
                                key={index}
                                className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                                onClick={() => {
                                  setFormData({
                                    ...formData,
                                    propertytype: type.toLowerCase(),
                                  });
                                  setPropertyTypeOpen(false);
                                }}
                              >
                                {type}
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                    {errors.propertytype && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.propertytype}
                      </span>
                    )}
                  </div>

                  {/* Sizes and Size Unit */}
                  <div className="flex gap-5 flex-wrap lg:flex-nowrap">
                    {/* Sizes Input */}
                    <div className="flex w-full flex-col">
                      <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                        Sizes
                      </label>
                      <div className="relative focus-within:text-black">
                        {/* Icon inside the input */}
                        <Ruler
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                          size={18}
                        />
                        <input
                          type="text"
                          name="sizes"
                          value={formData.sizes}
                          onChange={handleChange}
                          placeholder="Enter Sizes"
                          className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none focus:border-blue-500 shadow-none transition duration-200 w-full text-gray-800 placeholder-gray-500"
                        />
                      </div>
                    </div>

                    {/* Size Unit Dropdown */}
                    <div className="flex w-full lg:w-40 flex-col">
                      <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                        Size Unit
                      </label>
                      <div className="relative focus-within:text-black">
                        {/* Icon inside the dropdown */}
                        <Box
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                          size={18}
                        />
                        <div
                          className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                          onClick={() => setSizeUnitOpen(!sizeUnitOpen)}
                        >
                          <span>{formData.sizeunit || "Select"}</span>
                          <ChevronDown
                            className={`transform transition-transform duration-200 ${
                              sizeUnitOpen ? "rotate-180" : ""
                            } text-gray-500`}
                            size={18}
                          />
                        </div>

                        {/* Dropdown Options */}
                        {sizeUnitOpen && (
                          <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                            {[
                              { value: "sqft", label: "Square Feet" },
                              { value: "sqm", label: "Square Meters" },
                              { value: "acre", label: "Acres" },
                              { value: "sqyd", label: "Square Yards" },
                            ].map((unit, index) => (
                              <div
                                key={index}
                                className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                                onClick={() => {
                                  setFormData({
                                    ...formData,
                                    sizeunit: unit.value,
                                  });
                                  setSizeUnitOpen(false);
                                }}
                              >
                                {unit.label}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* BHK */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      BHK
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <Building2
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setBhkOpen(!bhkOpen)}
                      >
                        <span>{formData.bhk || "Select BHK"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            bhkOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {bhkOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {[
                            "1 BHK",
                            "2 BHK",
                            "2 BHK + 1",
                            "3 BHK",
                            "3 BHK + 1",
                            "4 BHK",
                            "4 BHK + 1",
                            "5 BHK",
                            "5 BHK + 1",
                            "6 BHK",
                            "6 BHK + 1",
                            "7 BHK",
                            "7 BHK + 1",
                            "8 BHK",
                            "8 BHK + 1",
                          ].map((bhkOption, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({ ...formData, bhk: bhkOption });
                                setBhkOpen(false);
                              }}
                            >
                              {bhkOption}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Slug */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Slug
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Optional Icon (customize if desired) */}
                      <FileText
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-opacity duration-200 ${
                          formData.slug ? "opacity-100" : "opacity-0"
                        }`}
                        size={18}
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="slug"
                        readOnly
                        value={formData.slug}
                        onChange={handleChange}
                        placeholder="Enter Slug"
                        className={`border-b-2 ${
                          errors.slug ? "border-red-500" : "border-blue-400"
                        } bg-white pl-10 py-2 focus:outline-none focus:border-blue-500 shadow-none transition duration-200 w-full text-gray-800 placeholder-gray-500`}
                      />
                    </div>
                    {errors.slug && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.slug}
                      </span>
                    )}
                  </div>

                  {/* Configurations */}

                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Configurations
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <Building2
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setConfigOpen(!configOpen)}
                      >
                        <span>
                          {formData.configurations || "Select Configuration"}
                        </span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            configOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {configOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {[
                            { label: "Semi Furnished", value: "semifurnished" },
                            {
                              label: "Fully Furnished",
                              value: "fullyfurnished",
                            },
                            { label: "Unfurnished", value: "unfurnished" },
                          ].map((option, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({
                                  ...formData,
                                  configurations: option.value,
                                });
                                setConfigOpen(false);
                              }}
                            >
                              {option.label}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Floors */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Total Floors
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <Building2
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setFloorsOpen(!floorsOpen)}
                      >
                        <span>{formData.floors || "Select Floors"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            floorsOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {floorsOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {[
                            "1 Floor",
                            "2 Floors",
                            "3 Floors",
                            "4 Floors",
                            "5 Floors",
                            "6 Floors",
                            "7 Floors",
                            "8 Floors",
                            "9 Floors",
                            "10 Floors",
                            "11 Floors",
                            "12 Floors",
                          ].map((floorOption, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({
                                  ...formData,
                                  floors: floorOption,
                                });
                                setFloorsOpen(false);
                              }}
                            >
                              {floorOption}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Min Price */}
                  <div className="flex flex-col">
                    <label className="text-lg font-medium mb-2 text-gray-700">
                      Min Price
                    </label>
                    <select
                      name="minprice"
                      className={`border ${
                        errors.minprice ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400`}
                      value={formData.minprice}
                      onChange={(e) => {
                        handleChange(e);
                        // Reset maxprice if it's less than or equal to new minprice
                        if (
                          parseInt(e.target.value, 10) >=
                          parseInt(formData.maxprice, 10)
                        ) {
                          setFormData((prev) => ({ ...prev, maxprice: "" }));
                        }
                      }}
                    >
                      <option value="" disabled>
                        Select Min Price
                      </option>
                      {minPriceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.minprice && (
                      <span className="text-red-500 text-sm mt-1">
                        {errors.minprice}
                      </span>
                    )}
                  </div>

                  {/* Max Price */}
                  <div className="flex flex-col">
                    <label className="text-lg font-medium mb-2 text-gray-700">
                      Max Price
                    </label>
                    <select
                      name="maxprice"
                      className={`border ${
                        errors.maxprice ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400`}
                      value={formData.maxprice}
                      onChange={handleChange}
                      disabled={!formData.minprice} // Disable if minprice is not selected
                    >
                      <option value="" disabled>
                        Select Max Price
                      </option>
                      {maxPriceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.maxprice && (
                      <span className="text-red-500 text-sm mt-1">
                        {errors.maxprice}
                      </span>
                    )}
                  </div>

                  {/* floor */}
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Floor
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <Building2
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setFloorOpen(!floorOpen)}
                      >
                        <span>{formData.floor || "Select Floor"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            floorOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {floorOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {[
                            "1st Floor",
                            "2nd Floor",
                            "3rd Floor",
                            "4th Floor",
                            "5th Floor",
                            "6th Floor",
                            "7th Floor",
                            "8th Floor",
                            "9th Floor",
                            "10th Floor",
                            "11th Floor",
                            "12th Floor",
                          ].map((floorOption, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({
                                  ...formData,
                                  floor: floorOption,
                                });
                                setFloorOpen(false);
                              }}
                            >
                              {floorOption}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status */}

                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Status
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <CheckCircle
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className={`border-b-2 ${
                          errors.status ? "border-red-500" : "border-blue-400"
                        } bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center`}
                        onClick={() => setStatusOpen(!statusOpen)}
                      >
                        <span>{formData.status || "Select Status"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            statusOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {statusOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {["Ready to Move", "Under Construction"].map(
                            (statusOption, index) => (
                              <div
                                key={index}
                                className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                                onClick={() => {
                                  setFormData({
                                    ...formData,
                                    status: statusOption,
                                  });
                                  setStatusOpen(false);
                                }}
                              >
                                {statusOption}
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                    {errors.status && (
                      <span className="text-red-500 text-sm mt-1">
                        {errors.status}
                      </span>
                    )}
                  </div>

                  {/* Role */}

                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Role
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the dropdown */}
                      <User
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className={`border-b-2 ${
                          errors.role ? "border-red-500" : "border-blue-400"
                        } bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center`}
                        onClick={() => setRoleOpen(!roleOpen)}
                      >
                        <span>{formData.role || "Select Role"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            roleOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {roleOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {["Broker", "Builder"].map((roleOption, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({ ...formData, role: roleOption });
                                setRoleOpen(false);
                              }}
                            >
                              {roleOption}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {errors.role && (
                      <span className="text-red-500 text-sm mt-1">
                        {errors.role}
                      </span>
                    )}
                  </div>

                  <div className="hidden">
                    {/* Pricing Details */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Pricing Details
                      </label>
                      <select
                        name="pricingdetails"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={formData.pricingdetails}
                        onChange={handleChange}
                      >
                        <option value="" disabled>
                          Select Pricing Details
                        </option>
                        <option value="basic">Basic</option>
                        <option value="premium">Premium</option>
                      </select>
                    </div>

                    {/* Towers */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Towers
                      </label>
                      <select
                        name="towers"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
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
                    </div>

                    {/* RERA ID */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        RERA ID
                      </label>
                      <input
                        type="text"
                        name="reraid"
                        value={formData.reraid}
                        onChange={handleChange}
                        placeholder="Enter RERA ID"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Possessions */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Possession
                      </label>
                      <input
                        type="text"
                        name="possession"
                        value={formData.possession}
                        onChange={handleChange}
                        placeholder="Enter Possession Date"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Total Project Area */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Total Project Area
                      </label>
                      <input
                        type="text"
                        name="totalprojectarea"
                        value={formData.totalprojectarea}
                        onChange={handleChange}
                        placeholder="Enter Total Project Area"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Meta Title */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Meta Title
                      </label>
                      <input
                        type="text"
                        name="metatitle"
                        value={formData.metatitle}
                        onChange={handleChange}
                        placeholder="Enter Meta Title"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Meta Keywords */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Meta Keywords
                      </label>
                      <input
                        type="text"
                        name="metakeywords"
                        value={formData.metakeywords}
                        onChange={handleChange}
                        placeholder="Enter Meta Keywords"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Meta Description */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Meta Description
                      </label>
                      <input
                        type="text"
                        name="metadesc"
                        value={formData.metadesc}
                        onChange={handleChange}
                        placeholder="Enter Meta Description"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Meta Schema */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Meta Schema
                      </label>
                      <input
                        type="text"
                        name="metaschema"
                        value={formData.metaschema}
                        onChange={handleChange}
                        placeholder="Enter Meta Schema"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    {/* Canonical */}
                    <div className="flex flex-col">
                      <label className="text-lg font-medium mb-2 text-gray-700">
                        Canonical
                      </label>
                      <input
                        type="text"
                        name="canonical"
                        value={formData.canonical}
                        onChange={handleChange}
                        placeholder="Enter Canonical URL"
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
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
              </>
            )}
            {/* Images, PDF, Video Section */}
            {step === 2 && (
              <>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  <Image className="inline-block mr-2 text-primary-500" />
                  Images, PDF, Video
                </h2>
                <div className=" gap-6">
                  {/* Property Images */}
                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <ImagePlus className="h-6 w-6 mr-2 text-blue-500" />
                        Property Images
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Luxury Image Grid */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.images ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="images"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload images
                      </span>
                    </div>
                    {errors?.images && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.images}
                      </span>
                    )}

                    {/* Image Previews */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                      {propertyImagePreviews.map((preview, index) => (
                        <div
                          key={index}
                          className="group relative aspect-square bg-white"
                        >
                          {/* Main Image Container */}
                          <div className="absolute inset-0 rounded-xl overflow-hidden shadow-md transition-shadow duration-300 group-hover:shadow-xl">
                            {/* Image */}
                            <div className="relative h-full bg-gradient-to-br from-slate-50 to-blue-50">
                              <img
                                src={preview}
                                alt={`Property Preview ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />

                              {/* Luxury Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Blue Border Effect on Hover */}
                            <div className="absolute inset-0 rounded-xl border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() => handleDeleteImage(index, "images")}
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300
                   before:absolute before:inset-0 before:rounded-full before:border before:border-blue-200 before:opacity-0 before:hover:opacity-100 before:transition-opacity"
                            aria-label="Delete Image"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>

                          {/* Elegant Image Counter */}
                          <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span
                              className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-blue-800 text-xs font-medium rounded-full shadow-lg
                       border border-blue-200/50"
                            >
                              Image {index + 1} of{" "}
                              {propertyImagePreviews.length}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amenities Images */}

                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                        Amenities Gallery
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Luxury Image Grid */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.amenitiesimg
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-green-500" />
                      <input
                        type="file"
                        name="amenitiesimg"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload images
                      </span>
                    </div>
                    {errors?.amenitiesimg && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.amenitiesimg}
                      </span>
                    )}

                    {/* Image Previews */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                      {amenitiesImagePreviews.map((preview, index) => (
                        <div
                          key={index}
                          className="group relative aspect-square bg-white"
                        >
                          {/* Main Image Container */}
                          <div className="absolute inset-0 rounded-xl overflow-hidden shadow-md transition-shadow duration-300 group-hover:shadow-xl">
                            {/* Image */}
                            <div className="relative h-full bg-gradient-to-br from-slate-50 to-green-50">
                              <img
                                src={preview}
                                alt={`Amenities Preview ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />

                              {/* Luxury Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Green Border Effect on Hover */}
                            <div className="absolute inset-0 rounded-xl border border-green-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteImage(index, "amenitiesimg")
                            }
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300
                   before:absolute before:inset-0 before:rounded-full before:border before:border-green-200 before:opacity-0 before:hover:opacity-100 before:transition-opacity"
                            aria-label="Delete Image"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>

                          {/* Elegant Image Counter */}
                          <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span
                              className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-green-800 text-xs font-medium rounded-full shadow-lg
                       border border-blue-200/50"
                            >
                              Image {index + 1} of{" "}
                              {amenitiesImagePreviews.length}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Banner Images */}

                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <ImagePlus className="h-5 w-5 mr-2 text-indigo-500" />
                        Banner Gallery
                      </h4>
                      <div className="h-px bg-gradient-to-r from-indigo-500/20 via-indigo-500/60 to-indigo-500/20 mt-2" />
                    </div>

                    {/* Luxury Image Grid */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.bannerimg ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-indigo-400 hover:bg-indigo-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-indigo-500" />
                      <input
                        type="file"
                        name="bannerimg"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-indigo-500">
                        Click to upload images
                      </span>
                    </div>
                    {errors?.bannerimg && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.bannerimg}
                      </span>
                    )}

                    {/* Image Previews */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                      {bannerImagePreviews.map((preview, index) => (
                        <div
                          key={index}
                          className="group relative aspect-square bg-white"
                        >
                          {/* Main Image Container */}
                          <div className="absolute inset-0 rounded-xl overflow-hidden shadow-md transition-shadow duration-300 group-hover:shadow-xl">
                            {/* Image */}
                            <div className="relative h-full bg-gradient-to-br from-slate-50 to-indigo-50">
                              <img
                                src={preview}
                                alt={`Banner Preview ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />

                              {/* Luxury Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Indigo Border Effect on Hover */}
                            <div className="absolute inset-0 rounded-xl border border-indigo-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteImage(index, "bannerimg")
                            }
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300
                   before:absolute before:inset-0 before:rounded-full before:border before:border-indigo-200 before:opacity-0 before:hover:opacity-100 before:transition-opacity"
                            aria-label="Delete Image"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>

                          {/* Elegant Image Counter */}
                          <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span
                              className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-indigo-800 text-xs font-medium rounded-full shadow-lg
                       border border-indigo-200/50"
                            >
                              Image {index + 1} of {bannerImagePreviews.length}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Builder Logo */}

                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                        Builder Logo
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Upload Area */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.builderlogo
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="builderlogo"
                        accept="image/*"
                        onChange={(e) =>
                          handleSingleFileChange(e, {
                            allowedTypes: ["image/"],
                            setPreview: setBuilderLogoPreview,
                            errorMessage: "Please upload a valid image file.",
                          })
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload logo
                      </span>
                    </div>

                    {errors?.builderlogo && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.builderlogo}
                      </span>
                    )}

                    {/* Image Preview */}
                    {builderLogoPreview && (
                      <div className="flex flex-col items-start my-4">
                        <div className="relative w-28 h-28 rounded-lg overflow-hidden shadow-md group transition-shadow duration-300">
                          {/* Image Container */}
                          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50">
                            <img
                              src={builderLogoPreview}
                              alt="Builder Logo Preview"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          </div>

                          {/* Border Effect on Hover */}
                          <div className="absolute inset-0 rounded-lg border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={handleDeleteLogo}
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300"
                            aria-label="Delete Logo"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Floor Plan */}
                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                        Floor Plan
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Upload Area */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.floorplan ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="floorplan"
                        accept="image/*"
                        onChange={(e) =>
                          handleSingleFileChange(e, {
                            allowedTypes: ["image/"],
                            setPreview: setFloorPlanPreview,
                            errorMessage: "Please upload a valid image file.",
                          })
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload floor plan
                      </span>
                    </div>

                    {errors?.floorplan && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.floorplan}
                      </span>
                    )}

                    {/* Floor Plan Preview */}
                    {floorPlanPreview && (
                      <div className="flex flex-col items-start my-4">
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden shadow-md group transition-shadow duration-300">
                          {/* Image Container */}
                          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50">
                            <img
                              src={floorPlanPreview}
                              alt="Floor Plan Preview"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          </div>

                          {/* Border Effect on Hover */}
                          <div className="absolute inset-0 rounded-lg border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={handleDeleteFloorPlan}
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300"
                            aria-label="Delete Floor Plan"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Site Map */}
                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                        SiteMap
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Upload Area */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.sitemap ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="sitemap"
                        accept="image/*"
                        onChange={(e) =>
                          handleSingleFileChange(e, {
                            allowedTypes: ["image/"],
                            setPreview: setSiteMapPreview,
                            errorMessage: "Please upload a valid image file.",
                          })
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload site map
                      </span>
                    </div>

                    {errors?.sitemap && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.sitemap}
                      </span>
                    )}

                    {/* Site Map Preview */}
                    {siteMapPreview && (
                      <div className="flex flex-col items-start my-4">
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden shadow-md group transition-shadow duration-300">
                          {/* Image Container */}
                          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50">
                            <img
                              src={siteMapPreview}
                              alt="Site Map Preview"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          </div>

                          {/* Border Effect on Hover */}
                          <div className="absolute inset-0 rounded-lg border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={handleDeleteSiteMap}
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300"
                            aria-label="Delete Site Map"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Site Plan */}
                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <Building2 className="h-5 w-5 mr-2 text-blue-500" />
                        Site Plan
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Upload Area */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.siteplan ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <ImagePlus className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="siteplan"
                        accept="image/*"
                        onChange={(e) =>
                          handleSingleFileChange(e, {
                            allowedTypes: ["image/"],
                            setPreview: setSitePlanPreview,
                            errorMessage: "Please upload a valid image file.",
                          })
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload site plan
                      </span>
                    </div>

                    {errors?.siteplan && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.siteplan}
                      </span>
                    )}

                    {/* Site Plan Preview */}
                    {sitePlanPreview && (
                      <div className="flex flex-col items-start my-4">
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden shadow-md group transition-shadow duration-300">
                          {/* Image Container */}
                          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50">
                            <img
                              src={sitePlanPreview}
                              alt="Site Plan Preview"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          </div>

                          {/* Border Effect on Hover */}
                          <div className="absolute inset-0 rounded-lg border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={handleDeleteSitePlan}
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-8 h-8 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 transition-all duration-300"
                            aria-label="Delete Site Plan"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Property Video */}
                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <Video className="h-5 w-5 mr-2 text-blue-500" />
                        Video
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Upload Area */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.video ? "border-red-500" : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <Video className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="video"
                        accept="video/*"
                        onChange={(e) =>
                          handleSingleFileChange(e, {
                            allowedTypes: ["video/"],
                            setPreview: setVideoPreview,
                            errorMessage: "Please upload a valid video file.",
                          })
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload video
                      </span>
                    </div>

                    {errors?.video && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.video}
                      </span>
                    )}

                    {/* Video Preview */}
                    {videoPreview && (
                      <div className="flex flex-col items-start my-4">
                        <div className="relative w-full max-w-lg overflow-hidden rounded-lg shadow-md group transition-shadow duration-300">
                          {/* Video Player */}
                          <video
                            src={videoPreview}
                            controls
                            className="w-full h-auto rounded-lg transition-transform duration-500 group-hover:scale-105"
                          />

                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                          {/* Border Effect */}
                          <div className="absolute inset-0 rounded-lg border border-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={handleDeleteVideo}
                            className="absolute top-3 right-3 flex items-center justify-center bg-white/90 backdrop-blur-sm text-red-500 
                   rounded-full w-10 h-10 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl
                   transform hover:-translate-y-0.5 hover:bg-red-500 hover:text-white transition-all duration-300"
                            aria-label="Delete Video"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Brochure PDF */}
                  <div className="mt-8">
                    {/* Elegant Section Header */}
                    <div className="mb-6">
                      <h4 className="text-lg font-serif text-slate-800 flex items-center">
                        <FileText className="h-5 w-5 mr-2 text-blue-500" />
                        Brochure PDF
                      </h4>
                      <div className="h-px bg-gradient-to-r from-blue-500/20 via-blue-500/60 to-blue-500/20 mt-2" />
                    </div>

                    {/* Upload Area */}
                    <div
                      className={`border-dashed border-2 ${
                        errors?.brochurepdf
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer relative transition hover:border-blue-400 hover:bg-blue-50 shadow-sm`}
                    >
                      <FileText className="h-8 w-8 text-gray-400 mb-2 transition hover:text-blue-500" />
                      <input
                        type="file"
                        name="brochurepdf"
                        accept="application/pdf"
                        onChange={(e) =>
                          handleSingleFileChange(e, {
                            allowedTypes: ["application/pdf"],
                            setPreview: setBrochurePDFPreview,
                            previewNameSetter: setBrochurePDFPreviewName,
                            errorMessage: "Please upload a valid PDF file.",
                          })
                        }
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-gray-500 hover:text-blue-500">
                        Click to upload PDF
                      </span>
                    </div>

                    {errors?.brochurepdf && (
                      <span className="text-red-500 text-sm mt-2">
                        {errors.brochurepdf}
                      </span>
                    )}

                    {/* PDF Preview */}
                    {brochurePDFPreview && (
                      <div className="flex flex-col items-start mt-6">
                        <div className="relative group w-full max-w-sm bg-white border border-blue-100 rounded-xl shadow-md transition-shadow duration-300 hover:shadow-lg">
                          {/* Top Accent Border */}
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-t-xl"></div>

                          <div className="p-6">
                            {/* PDF Icon and Filename */}
                            <div className="flex items-start space-x-4">
                              <div className="p-3 bg-blue-50 rounded-lg">
                                <FileText
                                  className="h-8 w-8 text-blue-600"
                                  strokeWidth={1.5}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-medium text-gray-900 truncate">
                                  {brochurePDFPreviewName || "Uploaded PDF"}
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                  PDF Document
                                </p>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-6 flex items-center justify-between space-x-4">
                              <a
                                href={brochurePDFPreview}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center px-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View PDF
                              </a>

                              <button
                                type="button"
                                onClick={handleDeleteBrochurePDF}
                                className="flex items-center px-4 py-2 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors duration-200"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* BHK Details Section */}
            {step === 3 && (
              <>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  <Bed className="inline-block mr-2 text-primary-500" />
                  BHK Details
                </h2>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="bg-white shadow-md rounded-lg p-6 lg:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-medium text-gray-700">
                        Type BHK
                      </label>
                      <button
                        type="button"
                        onClick={addTypeBhk}
                        className="bg-white text-gray-600 font-semibold p-2 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105 shadow-md border border-gray-300"
                      >
                        <Plus size={16} className="text-gray-600" />
                      </button>
                    </div>
                    {typeBhk.map((item, index) => (
                      <div key={index} className="flex items-center mb-3 gap-3">
                        <div className="relative w-full">
                          <Building2
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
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
                            className="border border-gray-300 pl-10 p-3 w-full focus:outline-none focus:border-blue-500 rounded-md bg-gray-50 transition"
                          />
                        </div>
                        <div className="relative w-full">
                          <Ruler
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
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
                            className="border border-gray-300 pl-10 p-3 w-full focus:outline-none focus:border-blue-500 rounded-md bg-gray-50 transition"
                          />
                        </div>
                        <div className="relative w-full">
                          <IndianRupee
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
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
                            className="border border-gray-300 pl-10 p-3 w-full focus:outline-none focus:border-blue-500 rounded-md bg-gray-50 transition"
                          />
                        </div>
                        {typeBhk.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTypeBhk(index)}
                            className="ml-2 bg-gray-100 text-gray-600 hover:text-red-500 rounded-full p-2 transition-transform transform hover:scale-110 shadow-sm"
                            aria-label="Delete BHK Entry"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Property Address Section */}
            {step === 4 && (
              <>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  <MapPin className="inline-block mr-2 text-primary-500" />
                  Property Address
                </h2>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Address */}

                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      Address
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* Icon inside the input */}
                      <MapPin
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-opacity duration-200 ${
                          formData.address ? "opacity-100" : "opacity-0"
                        }`}
                        size={18}
                      />
                      {/* Input Field */}
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter Address"
                        className={`border-b-2 ${
                          errors.address ? "border-red-500" : "border-blue-400"
                        } bg-white pl-10 py-2 focus:outline-none focus:border-blue-500 shadow-none transition duration-200 w-full text-gray-800 placeholder-gray-500`}
                      />
                    </div>
                    {errors.address && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.address}
                      </span>
                    )}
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
                  <div className="flex flex-col">
                    <label className="text-sm font-semibold mb-2 text-blue-400 tracking-wide">
                      City
                    </label>
                    <div className="relative focus-within:text-black">
                      {/* MapPin Icon inside the dropdown */}
                      <MapPin
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      {/* Dropdown Container */}
                      <div
                        className="border-b-2 border-blue-400 bg-white pl-10 py-2 focus:outline-none shadow-none transition duration-200 w-full text-gray-800 cursor-pointer flex justify-between items-center"
                        onClick={() => setCityOpen(!cityOpen)}
                      >
                        <span>{formData.city || "Select City"}</span>
                        <ChevronDown
                          className={`transform transition-transform duration-200 ${
                            cityOpen ? "rotate-180" : ""
                          } text-gray-500`}
                          size={18}
                        />
                      </div>

                      {/* Dropdown Options */}
                      {cityOpen && (
                        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                          {[
                            "Gurugram",
                            "Delhi",
                            "Noida",
                            "Faridabad",
                            "Sonipat",
                            "Basai",
                          ].map((cityOption, index) => (
                            <div
                              key={index}
                              className="p-3 hover:bg-blue-100 flex items-center cursor-pointer"
                              onClick={() => {
                                setFormData({ ...formData, city: cityOption });
                                setCityOpen(false);
                              }}
                            >
                              {cityOption}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {errors.city && (
                      <span className="text-red-500 text-xs mt-1">
                        {errors.city}
                      </span>
                    )}
                  </div>

                  {/* Map Location */}
                  <div className="flex flex-col lg:col-span-2 bg-white shadow-lg rounded-lg p-6">
                    <label className="text-lg font-semibold text-gray-800 mb-3">
                      Map Location
                    </label>

                    {/* Autocomplete Input Field */}
                    <div className="relative mb-5">
                      <Autocomplete
                        onLoad={(autoC) => setAutocomplete(autoC)}
                        onPlaceChanged={onPlaceChanged}
                      >
                        <input
                          type="text"
                          ref={inputRef}
                          placeholder="Search for a place"
                          className={`p-3 rounded-lg w-full border shadow-sm focus:ring-2 transition-all duration-200 focus:ring-blue-400 focus:border-blue-400 ${
                            errors.maplocation
                              ? "border-red-500"
                              : "border-gray-300"
                          } text-gray-700 placeholder-gray-500`}
                        />
                      </Autocomplete>
                      {errors.maplocation && (
                        <span className="text-red-500 text-sm mt-2">
                          {errors.maplocation}
                        </span>
                      )}
                    </div>

                    {/* Google Map */}
                    <div className="w-full h-80 rounded-lg overflow-hidden border border-gray-300 shadow-sm">
                      <GoogleMap
                        mapContainerStyle={containerStyle}
                        center={selectedLocation || center}
                        zoom={10}
                        onLoad={onLoad}
                        onUnmount={onUnmount}
                        ref={mapRef}
                      >
                        {selectedLocation && (
                          <MarkerF position={selectedLocation} />
                        )}
                        {selectedProperty && (
                          <InfoWindowF
                            position={selectedProperty.position}
                            onCloseClick={() => setSelectedProperty(null)}
                          >
                            <div className="text-gray-700 p-2">
                              <p>Property Location</p>
                            </div>
                          </InfoWindowF>
                        )}
                      </GoogleMap>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Additional Information Section */}
            {step === 5 && (
              <>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  <List className="inline-block mr-2 text-primary-500" />
                  Additional Information
                </h2>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* FAQ */}
                  <div className="flex flex-col lg:col-span-2 border p-6 rounded-lg border-gray-300 bg-white shadow-md">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-800">
                        FAQ
                      </label>
                      <button
                        type="button"
                        onClick={addFaq}
                        className="bg-gray-100 text-gray-700 font-semibold p-2 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105 shadow-md border border-gray-300"
                      >
                        <Plus size={18} className="text-gray-700" />
                      </button>
                    </div>

                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="flex items-center mb-4 gap-3 p-4 bg-gray-50 rounded-md shadow-sm"
                      >
                        <div className="relative w-full">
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
                            className="border border-gray-300 pl-10 p-3 rounded-md w-full focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 bg-white transition duration-200"
                          />
                        </div>

                        <div className="relative w-full">
                          <MessageSquare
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
                            className="border border-gray-300 pl-10 p-3 rounded-md w-full focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 bg-white transition duration-200"
                          />
                        </div>

                        {faqs.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeFaq(index)}
                            className="bg-gray-100 text-red-500 p-2 rounded-full hover:bg-red-100 transition-transform transform hover:scale-105 shadow-md"
                            aria-label="Remove FAQ"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Location Advantages */}

                  <div className="flex flex-col lg:col-span-2 border p-6 rounded-lg border-gray-300 bg-white shadow-md">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-800">
                        Location Advantages
                      </label>
                      <button
                        type="button"
                        onClick={addLocationAdvantage}
                        className="bg-gray-100 text-gray-700 font-semibold p-2 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105 shadow-md border border-gray-300"
                      >
                        <Plus size={18} className="text-gray-700" />
                      </button>
                    </div>

                    {locationAdvantages.map((advantage, index) => (
                      <div
                        key={index}
                        className="flex items-center mb-4 gap-3 p-4 bg-gray-50 rounded-md shadow-sm"
                      >
                        <div className="relative w-full">
                          <MapPin
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                          />
                          <input
                            type="text"
                            value={advantage}
                            onChange={(e) =>
                              handleLocationAdvantageChange(
                                index,
                                e.target.value
                              )
                            }
                            name={`locationAdvantage-${index}`}
                            placeholder="Enter a location advantage"
                            className="border border-gray-300 pl-10 p-3 rounded-md w-full focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 bg-white transition duration-200"
                          />
                        </div>

                        {locationAdvantages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeLocationAdvantage(index)}
                            className="bg-gray-100 text-red-500 p-2 rounded-full hover:bg-red-100 transition-transform transform hover:scale-105 shadow-md"
                            aria-label="Remove Location Advantage"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-col lg:col-span-2 border p-6 rounded-lg border-gray-300 bg-white shadow-md">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-800">
                        Highlights
                      </label>
                      <button
                        type="button"
                        onClick={addHighlight}
                        className="bg-gray-100 text-gray-700 font-semibold p-2 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105 shadow-md border border-gray-300"
                      >
                        <Plus size={18} className="text-gray-700" />
                      </button>
                    </div>

                    {highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-center mb-4 gap-3 p-4 bg-gray-50 rounded-md shadow-sm"
                      >
                        <div className="relative w-full">
                          <Star
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                          />
                          <input
                            type="text"
                            value={highlight}
                            onChange={(e) =>
                              handleHighlightChange(index, e.target.value)
                            }
                            name={`highlight-${index}`}
                            placeholder="Enter a highlight"
                            className="border border-gray-300 pl-10 p-3 rounded-md w-full focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 bg-white transition duration-200"
                          />
                        </div>

                        {highlights.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeHighlight(index)}
                            className="bg-gray-100 text-red-500 p-2 rounded-full hover:bg-red-100 transition-transform transform hover:scale-105 shadow-md"
                            aria-label="Remove Highlight"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* YouTube IDs */}
                  <div className="flex flex-col lg:col-span-2 border p-6 rounded-lg border-gray-300 bg-white shadow-md">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-lg font-semibold text-gray-800">
                        YouTube IDs
                      </label>
                      <button
                        type="button"
                        onClick={addYoutubeId}
                        className="bg-gray-100 text-gray-700 font-semibold p-2 rounded-full hover:bg-gray-200 transition-transform transform hover:scale-105 shadow-md border border-gray-300"
                      >
                        <Plus size={18} className="text-gray-700" />
                      </button>
                    </div>

                    {youtubeIds.map((youtubeId, index) => (
                      <div
                        key={index}
                        className="flex items-center mb-4 gap-3 p-4 bg-gray-50 rounded-md shadow-sm"
                      >
                        <div className="relative w-full">
                          <Youtube
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            size={20}
                          />
                          <input
                            type="text"
                            value={youtubeId}
                            onChange={(e) =>
                              handleYoutubeIdChange(index, e.target.value)
                            }
                            name={`youtubeId-${index}`}
                            placeholder="Enter a YouTube video ID"
                            className="border border-gray-300 pl-10 p-3 rounded-md w-full focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 bg-white transition duration-200"
                          />
                        </div>

                        {youtubeIds.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeYoutubeId(index)}
                            className="bg-gray-100 text-red-500 p-2 rounded-full hover:bg-red-100 transition-transform transform hover:scale-105 shadow-md"
                            aria-label="Remove YouTube ID"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Description */}
                  <div className="flex flex-col lg:col-span-2 mb-10">
                    <label className="text-lg font-semibold mb-3 text-gray-800">
                      Description
                    </label>
                    <div className="border border-gray-300 rounded-lg shadow-md overflow-hidden bg-white">
                      <ReactQuill
                        value={formData.description}
                        onChange={(content) =>
                          setFormData({ ...formData, description: content })
                        }
                        modules={modules}
                        theme="snow"
                        placeholder="Write something amazing..."
                        className="w-full h-64 focus:outline-none focus:border-none"
                      />
                    </div>
                  </div>
                </div>
                <div className=" bg-white p-8 rounded-lg shadow-lg border border-gray-200">
                  <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
                    Confirmation
                  </h2>
                  <div className="text-lg text-center">
                    <p className="font-bold text-gray-700 mb-2">
                      Are you sure these details are correct?
                    </p>
                    <p className="text-blue-500 mb-6">
                      If not, you can go back and edit the details using the
                      Previous button.
                    </p>
                  </div>

                  <div className="mt-6">
                    <label className="flex items-center justify-center">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={agreed}
                          onChange={(e) => setAgreed(e.target.checked)}
                          className="h-6 w-6 appearance-none border border-gray-300 rounded-md checked:bg-blue-500 focus:outline-none transition duration-200"
                        />
                        {/* Check Icon */}
                        <svg
                          className={`absolute top-0 left-0 w-6 h-6 text-white transform transition-opacity duration-200 ${
                            agreed ? "opacity-100" : "opacity-0"
                          }`}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M9 11.292l1.293-1.293a1 1 0 111.414 1.414L10.414 13.5l4.293 4.293a1 1 0 01-1.414 1.414L9 14.914 6.707 17.207a1 1 0 01-1.414-1.414l2.707-2.707z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>

                      <span className="ml-4 text-gray-700">
                        I agree to the{" "}
                        <Link
                          to="/terms"
                          className="text-blue-500 underline hover:text-blue-600 transition-colors"
                        >
                          Terms and Conditions
                        </Link>
                      </span>
                    </label>
                  </div>
                </div>
              </>
            )}

            {/* Submit Button */}
            <div className="mt-5 flex justify-between">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="flex items-center bg-gray-50 hover:bg-white text-gray-700 font-semibold py-3 px-5 border border-gray-300 shadow-sm transform hover:scale-105 transition-transform duration-300 focus:outline-none rounded-md"
                >
                  <ArrowLeft className="mr-2 text-gray-600" size={18} />
                  <span>Previous</span>
                </button>
              )}

              <button
                type={step === 5 ? "submit" : "button"}
                disabled={loading || (step === 5 && !agreed)}
                onClick={handleNextStep}
                className={`${
                  loading || (step === 5 && !agreed)
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                } text-white font-bold py-3 px-6 rounded shadow-md transform hover:scale-105 transition-transform duration-300 focus:outline-none flex items-center justify-center border border-blue-500`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-3 text-white" />
                    Processing...
                  </>
                ) : (
                  <span className="flex items-center">
                    {step === 5 ? "Post Property" : "Next"}
                    <ArrowRight className="ml-2" />
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default PostSale;
