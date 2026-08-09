// app/components/Sidebar.jsx

'use client';
import { Folder, ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar({ folders, currentFolderId, onSelectFolder, isOpen }) {
  if (!isOpen) return null;

  const renderFolderTree = (parentId = null, level = 0) => {
    const subfolders = folders.filter((f) => f.parent_id === parentId);
    if (subfolders.length === 0) return null;

    return (
      // Barra lateral esquerda dobrável com árvore de pastas e subpastas
      <ul className={`space-y-1 ${level > 0 ? 'ml-3 border-l border-gray-200 pl-2' : ''}`}>
        {subfolders.map((folder) => {
          const isSelected = currentFolderId === folder.id;
          return (
            <li key={folder.id}>
              {/* Botão para selecionar a pasta, com destaque se estiver selecionada */}
              <button
                onClick={() => onSelectFolder(folder.id)}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg transition-colors text-left ${
                  isSelected
                    ? 'bg-violet-500/50 text-gray-100 font-semibold'
                    : 'text-gray-700 hover:bg-violet-400/20'
                }`}
              >
                <Folder className={`w-4 h-4 shrink-0 ${isSelected ? 'text-blue-600 fill-violet-100' : 'text-blue-400'}`} />
                <span className="truncate text-white">{folder.name}</span>
              </button>
              {renderFolderTree(folder.id, level + 1)}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <motion.aside
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -200, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="w-64 border-r border-violet-200/20 bg-[#18003b] p-4 shrink-0 overflow-y-auto"
    >

      {/* Botão para voltar à tela inicial, com destaque se estiver selecionado */}
      <button
        onClick={() => onSelectFolder(null)}
        className={`w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium rounded-lg mb-3 transition-colors ${
          currentFolderId === null ? 'bg-violet-500/50 text-white' : 'text-white hover:bg-violet-400/20'
        }`}
      >
        <Home className="w-4 h-4" /> Início
      </button>

      <div className="text-[10px] font-semibold text-gray-100 uppercase tracking-wider px-2 mb-2">
        Pastas
      </div>
      {renderFolderTree(null)}
    </motion.aside>
  );
}