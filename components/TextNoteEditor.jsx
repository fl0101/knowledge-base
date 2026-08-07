'use client';
import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TextNoteEditor({ note, onBack, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const handleSave = () => {
    onSave({ ...note, title, content, type: 'text' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="flex flex-col h-screen bg-background"
    >
      {/* Barra superior de navegação */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/60 bg-background shrink-0">
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onBack}
            className="p-1.5 hover:bg-gray-200/60 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-black" />
          </button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título"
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

      {/* Area do editor expandida ocupando toda a tela restante */}
      <div className="flex-1 flex flex-col p-6 max-w-4xl w-full mx-auto">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Comece a escrever sua nota..."
          className="flex-1 w-full bg-transparent border-none focus:outline-none resize-none notebook-lines text-black text-base"
        />
      </div>
    </motion.div>
  );
}