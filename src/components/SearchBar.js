import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="searchbar-wrapper">
      <input
        type="text"
        placeholder="Search widgets..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="searchbar-input"
      />
    </div>
  );
}
