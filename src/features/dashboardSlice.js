import { createSlice } from "@reduxjs/toolkit";
import { initialDashboardState } from "../data/initialDashboardState";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    categories: initialDashboardState,
  },
  reducers: {
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload;
      const category = state.categories.find((cat) => cat.id === categoryId);
      if (category && !category.widgets.some(w => w.id === widget.id)) {
        category.widgets.push(widget);
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find((cat) => cat.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter((widget) => widget.id !== widgetId);
      }
    },
  },
});

export const { addWidget, removeWidget } = dashboardSlice.actions;
export default dashboardSlice.reducer;