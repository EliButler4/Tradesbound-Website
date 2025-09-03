import { createSlice } from "@reduxjs/toolkit";
import { BASE_URL, GET_JOB_TYPE_LISTINGS } from "../../API";
import axios from "axios";
import { toast } from "react-toastify";

let token = localStorage.getItem("token");

const initialState = {
  jobTypeDetails: null,
  loading: false,
  error: null,
};

const JobTypeDataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    setJobTypeDetails: (state, action) => {
      state.jobTypeDetails = action.payload.data;
      state.type = action.payload.type;
    },
    fetchDataStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDataSuccess: (state, action) => {
      state.loading = false;
      state.jobTypeDetails = action.payload.data;
      state.type = action.payload.type;
    },
    fetchDataFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    reset: () => initialState,
  },
});

// Async action creator
export const fetchJobTypes = () => async (dispatch) => {
  dispatch(JobTypeDataSlice.actions.fetchDataStart());
  let token = localStorage.getItem("token");
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  try {
    const response = await axios.get(BASE_URL + GET_JOB_TYPE_LISTINGS, {
      headers,
    });

    if (response.data.code === 200 && response.data.status === true) {
        
      dispatch(
        JobTypeDataSlice.actions.fetchDataSuccess(response.data)
      );
    } else {
      toast.error(response.data.error);
      dispatch(
        JobTypeDataSlice.actions.fetchDataFailure(
          response.data.error
        )
      );
    }
  } catch (error) {
    const errorMessage =
      error.response?.data?.error_description || "An error occurred";
    toast.error(errorMessage);
    dispatch(
        JobTypeDataSlice.actions.fetchDataFailure(errorMessage)
    );
  }
};

// Export actions and reducer
export const { setJobTypeDetails, reset: resetJobTypeData } = JobTypeDataSlice.actions;
export default JobTypeDataSlice.reducer;
