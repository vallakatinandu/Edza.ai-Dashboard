import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addWidget } from "../features/dashboardSlice";

export default function AddWidgetModal({ categoryId, onClose }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("text"); // "text" or "chart"
  const [text, setText] = useState("");
  const [chartType, setChartType] = useState("bar");
  const [chartData, setChartData] = useState(""); // JSON string input for chart
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    let payload = { categoryId, title: title.trim() };

    if (type === "text") {
      payload.text = text.trim();
    } else if (type === "chart") {
      try {
        const data = JSON.parse(chartData);
        payload.chart = { type: chartType, data };
      } catch (err) {
        alert("Invalid chart data. Please enter valid JSON.");
        return;
      }
    }

    dispatch(addWidget(payload));
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Widget</h2>
        <form onSubmit={handleSubmit}>
          <label>Widget Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Widget Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="text">Text</option>
            <option value="chart">Chart</option>
          </select>

          {type === "text" && (
            <>
              <label>Widget Text</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </>
          )}

          {type === "chart" && (
            <>
              <label>Chart Type</label>
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
              >
                <option value="bar">Bar</option>
                <option value="line">Line</option>
                <option value="pie">Pie</option>
              </select>

              <label>Chart Data (JSON)</label>
              <textarea
                value={chartData}
                placeholder='Example: [{"name":"A","value":12},{"name":"B","value":8}]'
                onChange={(e) => setChartData(e.target.value)}
              />
            </>
          )}

          <div className="modal-actions">
            <button type="submit">Add</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
