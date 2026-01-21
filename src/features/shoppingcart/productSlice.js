import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchproducts = createAsyncThunk(
  "products/fetchproducts",
  async () => {
    const response = await axios.get("https://fakestoreapi.com/Products");
    return response.data;
  },
);
const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle",
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchproducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchproducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchproducts.rejected, (state) => {
        state.status = "failed";
      });
  },
});
export default productSlice.reducer;
