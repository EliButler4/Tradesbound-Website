import { configureStore } from "@reduxjs/toolkit";
import dataReducer from "./actions/Data";
import employerDataReducer from "./actions/DataEmployer";
import jobTypeDataReducer from "./actions/JobType"
import searchReducer from "./actions/SearchSlice"
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import { combineReducers } from "@reduxjs/toolkit";

// Create a persist config
const persistConfig = {
  key: "root",
  storage,
};

// Combine your reducers
const rootReducer = combineReducers({
  data: dataReducer,
  employerData: employerDataReducer,
  jobTypeData: jobTypeDataReducer,
  search: searchReducer,
});

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the store
const store = configureStore({
  reducer: persistedReducer,
});

// Create the persistor
export const persistor = persistStore(store);

export default store;




// import { configureStore } from "@reduxjs/toolkit";
// import dataReducer from './actions/Data'
// import EmployerdataReducer from './actions/DataEmployer'

// const store = configureStore({
//     reducer:{
//         data: dataReducer,
//         employerData:EmployerdataReducer
//     }
// })

// export default store
