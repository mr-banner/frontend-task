import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addWidget } from '../../features/widgetsSlice';
import { v4 as uuidv4 } from 'uuid';

export default function AddWidgetModal({ categoryId, onClose }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [type, setType] = useState('bar');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      addWidget({
        categoryId,
        widget: {
          id: uuidv4(),
          title: title.trim() || 'Untitled',
          text: text.trim() || 'Random info',
          type
        }
      })
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-4 rounded shadow w-80">
        <h3 className="text-lg font-bold mb-2">Add Widget</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            className="border p-2 rounded"
            placeholder="Widget Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="Widget Text"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <select
            className="border p-2 rounded"
            value={type}
            onChange={(e) => setType(e.target.value)}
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
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
