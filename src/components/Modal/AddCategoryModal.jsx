import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addCategory } from '../../features/widgetsSlice';
import { v4 as uuidv4 } from 'uuid';

export default function AddCategoryModal({ onClose }) {
  const [categoryName, setCategoryName] = useState('');
  const [widgetTitle, setWidgetTitle] = useState('');
  const [widgetType, setWidgetType] = useState('bar');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const categoryId = uuidv4();
    dispatch(
      addCategory({
        id: categoryId,
        name: categoryName.trim() || 'New Category',
        widget: {
          id: uuidv4(),
          title: widgetTitle.trim() || 'Untitled Widget',
          type: widgetType,
          text: ''
        }
      })
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-4 rounded shadow w-96">
        <h3 className="text-lg font-bold mb-2">Add New Category</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            className="border p-2 rounded"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="First Widget Title"
            value={widgetTitle}
            onChange={(e) => setWidgetTitle(e.target.value)}
          />
          <select
            className="border p-2 rounded"
            value={widgetType}
            onChange={(e) => setWidgetType(e.target.value)}
          >
            <option value="bar">Bar</option>
            <option value="pie">Pie</option>
            <option value="donut">Donut</option>
            <option value="line">Line</option>
          </select>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="px-3 py-1 rounded bg-gray-200"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded bg-blue-600 text-white"
            >
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
