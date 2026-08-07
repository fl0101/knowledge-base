'use client';
import { useState } from 'react';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TaskNoteEditor({ note, onBack, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [items, setItems] = useState(note?.items || []);
  const [newItemText, setNewItemText] = useState('');

  const addItem = (e) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    setItems([...items, { id: Date.now(), text: newItemText, done: false }]);
    setNewItemText('');
  };

  const toggleItem = (id) => {
    setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  };

  const removeItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const handleSave = () => {
    onSave({ ...note, title, items, type: 'todo' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="flex flex-col h-full bg-background"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/60 bg-background">
        <div className="flex items-center gap-4 flex-1">
          <button onClick={onBack} className="p-1.5 hover:bg-gray-200/60 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-black" />
          </button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título da Lista"
            className="text-lg font-semibold bg-transparent text-black border-none focus:outline-none w-full"
          />
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-4 py-2 bg-black text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Save className="w-4 h-4" /> Salvar
        </button>
      </div>

      <div className="flex-1 p-6 max-w-2xl w-full mx-auto space-y-4">
        <form onSubmit={addItem} className="flex gap-2">
          <input
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="Nova tarefa..."
            className="flex-1 p-2.5 rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:border-cyan-500 bg-white"
          />
          <button type="submit" className="p-2.5 bg-black text-white rounded-lg hover:bg-gray-800">
            <Plus className="w-4 h-4" />
          </button>
        </form>

        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100">
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleItem(item.id)}
                  className="w-4 h-4 accent-cyan-500 rounded"
                />
                <span className={`text-sm ${item.done ? 'line-through text-gray-400' : 'text-black'}`}>
                  {item.text}
                </span>
              </label>
              <button onClick={() => removeItem(item.id)} className="p-1 text-gray-300 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}