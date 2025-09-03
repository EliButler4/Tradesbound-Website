import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  query: '',
};

const SearchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.query = action.payload;
    },
  },
});

export const { setSearchQuery } = SearchSlice.actions;
export const selectSearchQuery = (state) => state.search.query;
export default SearchSlice.reducer;
