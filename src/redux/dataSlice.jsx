import { createSlice } from "@reduxjs/toolkit";

const DataSlice = createSlice({
    name:"data",
    initialState:{
        AllData : []
    },
    reducers:{
        setData : (state,action)=>{
            state.AllData = action.payload
        }
    }
});

export const {setData} = DataSlice.actions;
export default DataSlice.reducer;