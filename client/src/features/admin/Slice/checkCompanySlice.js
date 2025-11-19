import checkCompanyApi from "../../../api/companyApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const checkCompanyData = createAsyncThunk(
  "checkCompanys/checkCompanyData",
  async (page) => {
    const checkCompany = await checkCompanyApi.getCheck(page);
    return checkCompany;
  }
);

const CheckCompany = createSlice({
  name: "checkCompanys",
  initialState: {
    checkCompany: [],
    loading: true,
    error: "",
  },
  reducers: {
    addcheckCompany: (state, action) => {
      checkCompanyApi.postcheckCompany(action.payload);
    },
    removecheckCompany: (state, action) => {
      checkCompanyApi.deletecheckCompany(action.payload);
    },
    updatecheckCompany: (state, action) => {
      checkCompanyApi.editcheckCompany(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(checkCompanyData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(checkCompanyData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(checkCompanyData.fulfilled, (state, action) => {
        state.loading = false;
        state.checkCompany = action.payload;
      });
  },
});

const { reducer, actions } = CheckCompany;
export const { addcheckCompany, removecheckCompany, updatecheckCompany } =
  actions;

export default reducer;
