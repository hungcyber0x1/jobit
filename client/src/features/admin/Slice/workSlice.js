import workApi from "../../../api/workApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const workData = createAsyncThunk("works/workData", async (page) => {
  const work = await workApi.getAll(page);
  return work;
});

const Work = createSlice({
  name: "works",
  initialState: {
    work: [],
    loading: true,
    error: "",
  },
  reducers: {
    addwork: (state, action) => {
      workApi.postwork(action.payload);
    },
    removework: (state, action) => {
      workApi.deletework(action.payload);
    },
    updatework: (state, action) => {
      workApi.editwork(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(workData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(workData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(workData.fulfilled, (state, action) => {
        state.loading = false;
        state.work = action.payload;
      });
  },
});

const { reducer, actions } = Work;
export const { addwork, removework, updatework } = actions;

export default reducer;
