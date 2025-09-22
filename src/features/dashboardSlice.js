import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  categories: [
    {
      id: "cspm",
      name: "CSPM Executive Dashboard",
      widgets: [
        { id: uuidv4(), title: "Summary", text: "This is a summary of key metrics." },
        { id: uuidv4(), title: "Alerts", text: "System alerts and notifications appear here." },
      ],
    },
    {
      id: "security",
      name: "Security Overview",
      widgets: [
        { id: uuidv4(), title: "Threats", text: "Current threats detected in the system." },
        { id: uuidv4(), title: "Compliance", text: "Compliance status across environments." },
      ],
    },
  ],
  searchQuery: "",
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    addCategory(state, action) {
      const { name } = action.payload;
      state.categories.push({ id: uuidv4(), name, widgets: [] });
    },
    removeCategory(state, action) {
      state.categories = state.categories.filter((c) => c.id !== action.payload);
    },
    addWidget(state, action) {
      const { categoryId, title, text, chart } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets.push({ id: uuidv4(), title, text, chart });
      }
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((c) => c.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter((w) => w.id !== widgetId);
      }
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
  },
});

export const { addCategory, removeCategory, addWidget, removeWidget, setSearchQuery } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
