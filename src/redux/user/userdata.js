import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ✅ API call se user fetch karne wala action
export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
  const response = await fetch("/api/user/status");
  const data = await response.json();
  return data; // API response return karo
});

const userSlice = createSlice({
  name: "user",
  initialState: {
    email: null,
    status: "idle",
  },
  reducers: {
    logout: (state) => {
      state.email = null;
      state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.email = action.payload.data.email; // ✅ Ensure API response has 'data.email'
      })
      .addCase(fetchUser.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
