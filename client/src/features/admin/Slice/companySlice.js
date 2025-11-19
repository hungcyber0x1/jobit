import companyApi from "../../../api/companyApi";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const companyData = createAsyncThunk(
  "companys/companyData",
  async (page) => {
    const company = await companyApi.getAll(page);
    return company;
  }
);

const Company = createSlice({
  name: "companys",
  initialState: {
    company: [],
    loading: true,
    error: "",
  },
  reducers: {
    addcompany: (state, action) => {
      companyApi.postcompany(action.payload);
    },
    removecompany: (state, action) => {
      companyApi.deletecompany(action.payload);
    },
    updatecompany: (state, action) => {
      companyApi.editcompany(action.payload);
    },
  },

  // ĐÃ SỬA: Chuyển đổi từ Object Notation sang Builder Callback Notation
  extraReducers: (builder) => {
    builder
      .addCase(companyData.pending, (state) => {
        state.loading = true;
      })
      // ĐÃ SỬA LỖI LOGIC: Khi rejected (tải thất bại), loading phải là false
      .addCase(companyData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(companyData.fulfilled, (state, action) => {
        state.loading = false;
        state.company = action.payload;
      });
  },
});

const { reducer, actions } = Company;
export const { addcompany, removecompany, updatecompany } = actions;

export default reducer;
