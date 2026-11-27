import { createSlice } from "@reduxjs/toolkit";

const modalSlice = createSlice({
  name: "modal",
  initialState: {
    isOpened: false,
    modalType: null,
    authType: null,
  },
  reducers: {
    closeModal(current) {
      current.isOpened = false;
      current.modalType = null;
      current.authType = null;
    },
    openModal(current, action) {
      current.isOpened = true;
      current.modalType = action.payload;
    },
    setAuthType(current, action) {
      current.authType = action.payload;
    },
  },
});

export const { closeModal, openModal, setAuthType } = modalSlice.actions;
export default modalSlice.reducer;
