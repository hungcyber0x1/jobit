import userApi from "../../../api/userApi";
const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");

export const userData = createAsyncThunk("users/userData", async (page) => {
  const user = await userApi.getAll(page);
  return user;
});

const User = createSlice({
  name: "users",
  initialState: {
    user: [],
    loading: true,
    error: "",
  },
  reducers: {
    adduser: (state, action) => {
      userApi.postuser(action.payload);
    },
    removeuser: (state, action) => {
      userApi.deleteuser(action.payload);
    },
    updateuser: (state, action) => {
      userApi.edituser(action.payload);
    },
    // ⭐ ĐÃ THÊM ACTION LOGOUT VÀO ĐÂY
    logout: (state) => {
      state.user = []; // Xóa dữ liệu người dùng khỏi state
      localStorage.removeItem("token"); // Xóa token khỏi Local Storage
      // Thêm logic dọn dẹp state nếu cần
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(userData.pending, (state) => {
        state.loading = true;
      })
      .addCase(userData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(userData.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      });
  },
});

const { reducer, actions } = User;

// ⭐ CẬP NHẬT EXPORT: Thêm 'logout' vào danh sách export
export const { adduser, removeuser, updateuser, logout } = actions;

export default reducer;
