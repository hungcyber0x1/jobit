import newApi from "../../../api/newApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const newData = createAsyncThunk("news/newData", async (page) => {
  const news = await newApi.getAll(page);
  return news;
});

const New = createSlice({
  name: "news",
  initialState: {
    new: [],
    loading: true,
    error: "",
  },
  reducers: {
    addnew: (state, action) => {
      newApi.postnew(action.payload);
    },
    removenew: (state, action) => {
      newApi.deletenew(action.payload);
    },
    updatenew: (state, action) => {
      newApi.editnew(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(newData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(newData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(newData.fulfilled, (state, action) => {
        state.loading = false;
        state.new = action.payload;
      });
  },
});

const { reducer, actions } = New;
export const { addnew, removenew, updatenew } = actions;

export default reducer;
