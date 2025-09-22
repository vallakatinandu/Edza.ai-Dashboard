import React from "react";
import Widget from "./Widget";

export default function Category({ category }) {
  if (category.widgets.length === 0) {
    return <div className="empty">No widgets in this category.</div>;
  }

  return (
    <div className="widgets-grid">
      {category.widgets.map((widget) => (
        <Widget key={widget.id} widget={widget} categoryId={category.id} />
      ))}
    </div>
  );
}
