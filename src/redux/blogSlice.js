import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../local/localStorage.js";

export const blogSlice = createSlice({
  name: "bug",
  initialState: { add: getData() || [] },
  reducers: {
    addTask: (state, action) => {
      if (!state.add) state.add = [];
      state.add.push(action.payload);
      setData(state.add);
    },
    deleteTask: (state, action) => {
      const id = action.payload;
      state.add = state.add.filter((item) => item.id !== id);
      setData(state.add);
    },
    updateTask: (state, action) => {
      const updatePost = action.payload;
      console.log(updatePost);
      state.add = state.add.map((item) =>
        item.id == updatePost.id ? updatePost : item,
      );
      setData(state.add);
    },
  },
});

export const { addTask, deleteTask, updateTask } = blogSlice.actions;
export default blogSlice.reducer;
