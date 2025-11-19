import socialNetworkApi from "../../../api/socialNetworkApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const socialNetworkData = createAsyncThunk(
  "socialNetworks/socialNetworkData",
  async (page) => {
    const socialNetwork = await socialNetworkApi.getAll(page);
    return socialNetwork;
  }
);

const SocialNetwork = createSlice({
  name: "socialNetworks",
  initialState: {
    socialNetwork: [],
    loading: true,
    error: "",
  },
  reducers: {
    addsocialNetwork: (state, action) => {
      socialNetworkApi.postsocialNetwork(action.payload);
    },
    removesocialNetwork: (state, action) => {
      socialNetworkApi.deletesocialNetwork(action.payload);
    },
    updatesocialNetwork: (state, action) => {
      socialNetworkApi.editsocialNetwork(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(socialNetworkData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(socialNetworkData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(socialNetworkData.fulfilled, (state, action) => {
        state.loading = false;
        state.socialNetwork = action.payload;
      });
  },
});

const { reducer, actions } = SocialNetwork;
export const { addsocialNetwork, removesocialNetwork, updatesocialNetwork } =
  actions;

export default reducer;
