import { createSlice } from "@reduxjs/toolkit";
import { BASE_URL, GET_USER_PROFILE } from "../../API";
import axios from "axios";
import { toast } from "react-toastify";

let token = localStorage.getItem("token");

const initialState = {
  userDetails: null,
  type: null,
  loading: false,
  error: null,
  loginData: [],
};

const DataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    setType : (state, action) => {
      state.type = action.payload
  },
    setUserDetails: (state, action) => {
      state.userDetails = action.payload.data;
      state.type = action.payload.type;
    },
    fetchUserDetailsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchUserDetailsSuccess: (state, action) => {
      state.loading = false;
      state.userDetails = action.payload.data;
      state.type = action.payload.type;
    },
    fetchUserDetailsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setLoginData: (state, action) => {
      state.loginData = action.payload;
    },
    reset: () => initialState,
  },
});

// Async action creator
export const fetchUserDetails = () => async (dispatch) => {
  dispatch(DataSlice.actions.fetchUserDetailsStart());
  let token = localStorage.getItem("token");
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  try {
    const response = await axios.get(BASE_URL + GET_USER_PROFILE, { headers });

    if (response.data.code === 200 && response.data.status === true) {
      dispatch(DataSlice.actions.fetchUserDetailsSuccess(response.data));
      dispatch(DataSlice.actions.setType(response.data.type))
      
    } else {
      toast.error(response.data.error);
      dispatch(DataSlice.actions.fetchUserDetailsFailure(response.data.error));
    }
  } catch (error) {
    const errorMessage =
      error.response?.data?.error_description || "An error occurred";
    toast.error(errorMessage);
    dispatch(DataSlice.actions.fetchUserDetailsFailure(errorMessage));
  }
};

// Export actions and reducer
export const { setType, setUserDetails, setLoginData,reset } = DataSlice.actions;
export default DataSlice.reducer;
