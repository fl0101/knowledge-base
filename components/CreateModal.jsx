'use client';
import { useState } from 'react';

export default function CreateModal({ isOpen, onClose, onCreateFolder }) {
  const [folderName, setFolderName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!folderName.trim()) return;
    onCreateFolder(folderName);
    setFolderName('');
    onClose();
  };

  return (

    // Card de criação de pasta com modal centralizado
    <div className="fixed inset-0 bg-black/20 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-xs border border-gray-100 shadow-xl">
        <h3 className="text-sm font-bold text-black mb-4">Nova Pasta</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Nome da pasta"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:border-cyan-500"
            autoFocus
          />
          <div className="flex justify-end gap-2">

            {/* Botão de Cancelar */}
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-100 rounded-lg"
            >
              Cancelar
            </button>

            {/* Botão para Criar */}
            <button
              type="submit"
              className="px-3 py-1.5 text-xs bg-cyan-500 text-white font-medium rounded-lg hover:bg-cyan-600"
            >
              Criar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}