import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedProjectId: null,
  isModalOpen: false,
};

const projectSlice = createSlice({
  name: "projects",

  initialState,

  reducers: {
    openModal: (state, action) => {
      state.selectedProjectId = action.payload;
      state.isModalOpen = true;
    },

    closeModal: (state) => {
      state.selectedProjectId = null;
      state.isModalOpen = false;
    },
  },
});

export const { openModal, closeModal } = projectSlice.actions;
export default projectSlice.reducer;
