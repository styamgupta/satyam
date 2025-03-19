import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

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
        // Check if authenticated and data exists
        if (action.payload.authenticated && action.payload.data && action.payload.data.email) {
          state.email = action.payload.data.email;
        } else {
          state.email = null; // Reset email if not authenticated
        }
      })
      .addCase(fetchUser.rejected, (state) => {
        state.status = "failed";
        state.email = null; // Reset email on rejection
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;