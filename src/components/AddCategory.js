import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCategory } from "../features/dashboardSlice";

export default function AddCategory() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addCategory({ name: name.trim() }));
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-category-form">
      <input
        type="text"
        placeholder="New category name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="add-category-input"
      />
      <button type="submit" className="add-category-button">
        Add
      </button>
    </form>
  );
}
