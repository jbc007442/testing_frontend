// propertySlice.js

import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { message } from "../../component/toastify/customtoastify";

// Create Property Slice
const propertySlice = createSlice({
  name: "property",
  initialState: {
    loading: false,
    error: null,
    success: null,
    properties: [], // Array to hold multiple properties
    property: {}, // Single property for adding/updating
  },
  reducers: {
    // Add Property
    addRequest(state) {
      state.loading = true;
      state.error = null;
      state.property = {};
    },
    addSuccess(state, action) {
      state.loading = false;
      state.error = null;
      state.success = "Project created successfully";
      state.property = action.payload;
    },
    addFailed(state, action) {
      state.loading = false;
      state.property = {};
      state.error = action.payload || "Error creating project";
    },

    // Get Multiple Properties
    getRequest(state) {
      state.loading = true;
      state.error = null;
    },
    getSuccess(state, action) {
      state.loading = false;
      state.properties = action.payload; // Set properties from payload
    },
    getFailed(state, action) {
      state.loading = false;
      state.error = action.payload || "Error fetching properties";
    },

    // Get Single Property by ID
    getPropertyByIdRequest(state) {
      state.loading = true;
      state.error = null;
    },
    getPropertyByIdSuccess(state, action) {
      state.loading = false;
      state.property = action.payload; // Set single property
    },
    getPropertyByIdFailed(state, action) {
      state.loading = false;
      state.error = action.payload || "Error fetching the property";
    },

    // Delete Property
    deleteRequest(state) {
      state.loading = true;
      state.error = null;
    },
    deleteSuccess(state, action) {
      state.loading = false;
      state.success = "Property deleted successfully";
      state.properties = state.properties.filter(
        (property) => property._id !== action.payload.id // Ensure you're using _id here
      );
    },
    deleteFailed(state, action) {
      state.loading = false;
      state.error = action.payload || "Error deleting property";
    },

    // Update Property
    updateRequest(state) {
      state.loading = true;
      state.error = null;
    },
    updateSuccess(state, action) {
      state.loading = false;
      state.success = "Property updated successfully";
      const index = state.properties.findIndex(
        (property) => property._id === action.payload._id // Ensure consistency with _id
      );
      if (index !== -1) {
        state.properties[index] = action.payload; // Update the property in the array
      }
      state.property = action.payload; // Update the single property
    },
    updateFailed(state, action) {
      state.loading = false;
      state.error = action.payload || "Error updating property";
    },
  },
});

// Export actions
export const {
  addRequest,
  addSuccess,
  addFailed,
  getRequest,
  getSuccess,
  getFailed,
  getPropertyByIdRequest,
  getPropertyByIdSuccess,
  getPropertyByIdFailed,
  deleteRequest,
  deleteSuccess,
  deleteFailed,
  updateRequest,
  updateSuccess,
  updateFailed,
} = propertySlice.actions;

// Thunks

// Add Property
export const addProperty = (formData) => async (dispatch) => {
  try {
    dispatch(addRequest());

    const response = await axios.post(
      "http://localhost:5000/api/property/addproperty",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    dispatch(addSuccess(response.data));
    message.success("Project created successfully");
  } catch (error) {
    dispatch(addFailed(error.message));
    message.error("Error creating project");
    console.log(`Error creating project : ${error}`);
  }
};

// Get Multiple Properties
export const getProperties = () => async (dispatch) => {
  try {
    dispatch(getRequest());
    const response = await axios.get(
      "http://localhost:5000/api/property/getproperties"
    );
    dispatch(getSuccess(response.data));
  } catch (error) {
    dispatch(getFailed(error.message));
    message.error("Error fetching properties");
  }
};

// Get Single Property by ID and Type
export const getPropertyByIdAndType = (id, type) => async (dispatch) => {
  try {
    dispatch(getPropertyByIdRequest());
    const response = await axios.get(
      `http://localhost:5000/api/property/getproperty/${id}/${type}`
    );
    dispatch(getPropertyByIdSuccess(response.data));
  } catch (error) {
    const errorMsg =
      error.response?.data?.message ||
      error.message ||
      "Error fetching property";
    dispatch(getPropertyByIdFailed(errorMsg));
    message.error(errorMsg);
  }
};

// Delete Property
export const deleteProperty =
  ({ id, type }) =>
  async (dispatch) => {
    try {
      dispatch(deleteRequest());
      await axios.delete(
        `http://localhost:5000/api/property/deleteproperty/${type}/${id}`
      );
      dispatch(deleteSuccess({ id }));
      message.success("Property deleted successfully");
    } catch (error) {
      dispatch(deleteFailed(error.response?.data?.message || error.message));
      message.error(error.response?.data?.message || "Error deleting property");
    }
  };

// Update Property
export const updateProperty = (id, type, formData) => async (dispatch) => {
  try {
    dispatch(updateRequest());
    const response = await axios.patch(
      `http://localhost:5000/api/property/updateproperty/${id}/${type}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    dispatch(updateSuccess(response.data));
    message.success("Property updated successfully");
  } catch (error) {
    const errorMsg =
      error.response?.data?.message ||
      error.message ||
      "Error updating property";
    dispatch(updateFailed(errorMsg));
    message.error(errorMsg);
  }
};

export default propertySlice.reducer;
