'use client';
import { useState } from 'react';
import { Menu, Plus, FolderPlus, FileText, CheckSquare, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header({ toggleSidebar, onOpenCreateModal, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200/60 bg-gray-500 relative z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-1.5 hover:bg-gray-200/60 rounded-lg transition-colors text-white"
          title="Alternar barra lateral"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-white">Knowledge base</h1>
      </div>

      <div className="flex items-center gap-2 relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 bg-black text-white rounded-full hover:bg-gray-800 transition-transform active:scale-95"
          title="Criar novo..."
        >
          <Plus className="w-5 h-5" />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 w-48 bg-white border border-gray-100 shadow-lg rounded-xl p-1.5 z-30"
            >
              <button
                onClick={() => { onOpenCreateModal('folder'); setMenuOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-800 hover:bg-cyan-50 hover:text-cyan-600 rounded-lg transition-colors"
              >
                <FolderPlus className="w-4 h-4 text-cyan-500" /> Criar pasta
              </button>
              <button
                onClick={() => { onOpenCreateModal('text'); setMenuOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FileText className="w-4 h-4 text-gray-600" /> Criar nota de texto
              </button>
              <button
                onClick={() => { onOpenCreateModal('todo'); setMenuOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <CheckSquare className="w-4 h-4 text-gray-600" /> Criar tarefa
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={onSignOut}
          className="p-2 text-gray-400 hover:text-black rounded-lg transition-colors ml-2"
          title="Sair"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}