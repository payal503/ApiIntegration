import { configureStore } from "@reduxjs/toolkit";
import DataSlice from "./dataSlice.jsx";

const store = configureStore({
   reducer:{
     Data: DataSlice
   }
}) 

export default store;