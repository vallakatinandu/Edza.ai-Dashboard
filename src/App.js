import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Category from "./components/Category";
import AddWidgetModal from "./components/AddWidgetModal";
import AddCategory from "./components/AddCategory";
import SearchBar from "./components/SearchBar";
import { setSearchQuery, removeCategory } from "./features/dashboardSlice";

export default function App() {
  const categories = useSelector((s) => s.dashboard.categories);
  const searchQuery = useSelector((s) => s.dashboard.searchQuery);
  const dispatch = useDispatch();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState(null);

  const [visibleCategories, setVisibleCategories] = useState(
    categories.map((c) => c.id)
  );

  function openAddWidget(catId) {
    setModalCategory(catId);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setModalCategory(null);
  }

  function toggleCategory(id) {
    setVisibleCategories((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const filteredCategories = categories.map((cat) => {
    const filteredWidgets = cat.widgets.filter((w) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        w.title.toLowerCase().includes(q) ||
        (w.text && w.text.toLowerCase().includes(q))
      );
    });
    return { ...cat, widgets: filteredWidgets };
  });

  return (
    <div className="app">
      <header className="header">
        <h1>Edza.ai Dashboard</h1>
        <SearchBar
          value={searchQuery}
          onChange={(v) => dispatch(setSearchQuery(v))}
        />
      </header>

      <div className="layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3>Categories</h3>
          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={visibleCategories.includes(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                  />
                  {cat.name}
                </label>
                <button
                  className="delete-btn"
                  onClick={() => dispatch(removeCategory(cat.id))}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <AddCategory />
        </aside>

        {/* Main content */}
        <main className="main-content">
          {filteredCategories
            .filter((cat) => visibleCategories.includes(cat.id))
            .map((cat) => (
              <div key={cat.id} className="category-section">
                <div className="category-header">
                  <h2>{cat.name}</h2>
                  <button onClick={() => openAddWidget(cat.id)}>
                    + Add Widget
                  </button>
                </div>
                <Category category={cat} />
              </div>
            ))}
        </main>
      </div>

      {modalOpen && (
        <AddWidgetModal categoryId={modalCategory} onClose={closeModal} />
      )}
    </div>
  );
}
