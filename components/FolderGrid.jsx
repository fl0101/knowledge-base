'use client';
import { Folder, FileText, CheckSquare, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FolderGrid({ folders, notes, onOpenFolder, onOpenNote, onDeleteItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
    >
      {/* Exibir Pastas */}
      {folders.map((folder) => (
        <motion.div
          key={folder.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative flex flex-col items-center justify-center p-4 bg-white border border-gray-100 rounded-2xl shadow-xl hover:shadow-2xl hover:border-cyan-200 cursor-pointer transition-all"
          onClick={() => onOpenFolder(folder.id)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onDeleteItem('folder', folder.id); }}
            className="absolute top-2 right-2 p-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Excluir"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <Folder className="w-12 h-12 text-cyan-500 fill-cyan-50 mb-2" />
          <span className="text-xs font-medium text-black text-center truncate w-full px-1">
            {folder.name}
          </span>
        </motion.div>
      ))}

      {/* Exibir Notas */}
      {notes.map((note) => (
        <motion.div
          key={note.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative flex flex-col items-center justify-center p-4 bg-white border border-gray-100 rounded-2xl shadow-xl hover:shadow-2xl cursor-pointer transition-all"
          onClick={() => onOpenNote(note)}
        >
          {/* Botão para Excluir */}
          <button
            onClick={(e) => { e.stopPropagation(); onDeleteItem('note', note.id); }}
            className="absolute top-2 right-2 p-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Excluir"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          {/* Ícone da nota, dependendo do tipo */}
          {note.type === 'text' ? (
            <FileText className="w-10 h-10 text-gray-600 mb-2" />
          ) : (
            <CheckSquare className="w-10 h-10 text-gray-600 mb-2" />
          )}

          
          <span className="text-xs font-medium text-black text-center truncate w-full px-1">
            {note.title || 'Sem título'}
          </span>
        </motion.div>
      ))}

      {folders.length === 0 && notes.length === 0 && (
        <div className="col-span-full text-center py-16 text-xs text-gray-400">
          Esta pasta está vazia. Clique no "+" para criar algo.
        </div>
      )}
    </motion.div>
  );
}