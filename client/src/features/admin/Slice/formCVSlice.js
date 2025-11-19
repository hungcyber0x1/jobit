import formCVApi from "../../../api/formCVApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const formCVData = createAsyncThunk(
  "formCVs/formCVData",
  async (page) => {
    const formCV = await formCVApi.getAll(page);
    return formCV;
  }
);

const FormCv = createSlice({
  name: "formCVs",
  initialState: {
    formCV: [],
    loading: true,
    error: "",
  },
  reducers: {
    addformCV: (state, action) => {
      formCVApi.postformCV(action.payload);
    },
    removeformCV: (state, action) => {
      formCVApi.deleteformCV(action.payload);
    },
    updateformCV: (state, action) => {
      formCVApi.editformCV(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(formCVData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(formCVData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(formCVData.fulfilled, (state, action) => {
        state.loading = false;
        state.formCV = action.payload;
      });
  },
});

const { reducer, actions } = FormCv;
export const { addformCV, removeformCV, updateformCV } = actions;

export default reducer;
