import tagApi from "../../../api/tagApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const tagData = createAsyncThunk("tags/tagData", async (page) => {
  const tag = await tagApi.getAll(page);
  return tag;
});

const Tag = createSlice({
  name: "tags",
  initialState: {
    tag: [],
    loading: true,
    error: "",
  },
  reducers: {
    addtag: (state, action) => {
      tagApi.posttag(action.payload);
    },
    removetag: (state, action) => {
      tagApi.deletetag(action.payload);
    },
    updatetag: (state, action) => {
      tagApi.edittag(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(tagData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(tagData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(tagData.fulfilled, (state, action) => {
        state.loading = false;
        state.tag = action.payload;
      });
  },
});

const { reducer, actions } = Tag;
export const { addtag, removetag, updatetag } = actions;

export default reducer;
