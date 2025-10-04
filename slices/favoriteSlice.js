import { createSlice } from "@reduxjs/toolkit";


const favSlice = createSlice({
    name:'favorite',
    initialState:{
        items:[]
    },reducers: {
        addFav: (state,action)=> {
            if (!state.items.find(item => item.id === action.payload.id)) {
                state.items.push(action.payload);
            }
        },
        removeFav : (state,action)=> {
            state.items = state.items.filter(item => item.id !== action.payload.id)
        }
    }
})


export const { addFav, removeFav } = favSlice.actions;
export default favSlice.reducer;