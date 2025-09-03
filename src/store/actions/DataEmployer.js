import { createSlice } from "@reduxjs/toolkit";
import { BASE_URL, GET_EMPLOYER_PROFILE } from "../../API";
import axios from "axios";
import { toast } from "react-toastify";
import { setType } from "./Data";

const initialState = {
  employerDetails: null,
  employerJobPostCount: null,
  loading: false,
  error: null,
};

const EmployerDataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    setEmployerDetails: (state, action) => {
      state.employerDetails = action.payload.data;
      state.type = action.payload.type;
    },
    fetchEmployerDetailsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchEmployerDetailsSuccess: (state, action) => {
      state.loading = false;
      state.employerDetails = action.payload.data;
      state.type = action.payload.type;
    },
    fetchEmployerDetailsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setEmployerJobPostCount: (state, action) => {
      state.employerJobPostCount = action.payload;
    },

    reset: () => initialState,
  },
});

// Async action creator
export const fetchEmployerDetails = () => async (dispatch) => {
  let token = localStorage.getItem("token");
  dispatch(EmployerDataSlice.actions.fetchEmployerDetailsStart());
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  try {
    const response = await axios.get(BASE_URL + GET_EMPLOYER_PROFILE, {
      headers,
    });
    if (response.data.code === 200 && response.data.status === true) {
      dispatch(EmployerDataSlice.actions.fetchEmployerDetailsSuccess(response.data));
      dispatch(setType(response.data.type));
      dispatch(EmployerDataSlice.actions.setEmployerJobPostCount(response.data.job_post_count));
    } else {
      toast.error(response.data.error);
      dispatch(
        EmployerDataSlice.actions.fetchEmployerDetailsFailure(
          response.data.error
        )
      );
    }
  } catch (error) {
    const errorMessage =
      error.response?.data?.error_description || "An error occurred";
    toast.error(errorMessage);
    dispatch(
      EmployerDataSlice.actions.fetchEmployerDetailsFailure(errorMessage)
    );
  }
};

// Export actions and reducer
export const { setEmployerDetails, reset: resetEmployerData, setEmployerJobPostCount } = EmployerDataSlice.actions;
export default EmployerDataSlice.reducer;
