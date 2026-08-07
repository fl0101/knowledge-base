'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import Auth from '../components/Auth';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import FolderGrid from '../components/FolderGrid';
import TextNoteEditor from '../components/TextNoteEditor';
import TaskNoteEditor from '../components/TaskNoteEditor';
import CreateModal from '../components/CreateModal';

export default function Home() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const [folders, setFolders] = useState([]);
  const [notes, setNotes] = useState([]);
  const [currentFolderId, setCurrentFolderId] = useState(null);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNote, setActiveNote] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchData();
    }
  }, [session, currentFolderId]);

  const fetchData = async () => {
    const { data: foldersData } = await supabase.from('folders').select('*');
    
    let query = supabase.from('notes').select('*');
    if (currentFolderId) {
      query = query.eq('folder_id', currentFolderId);
    } else {
      query = query.is('folder_id', null);
    }
    const { data: notesData } = await query;

    setFolders(foldersData || []);
    setNotes(notesData || []);
  };

  const handleCreateFolder = async (name) => {
    await supabase.from('folders').insert([{ name, parent_id: currentFolderId }]);
    fetchData();
  };

  const handleOpenCreateModal = (type) => {
    if (type === 'folder') {
      setModalOpen(true);
    } else {
      setActiveNote({ title: '', content: '', items: [], type, folder_id: currentFolderId });
    }
  };

  const handleSaveNote = async (noteToSave) => {
    if (noteToSave.id) {
      await supabase.from('notes').update(noteToSave).eq('id', noteToSave.id);
    } else {
      await supabase.from('notes').insert([noteToSave]);
    }
    setActiveNote(null);
    fetchData();
  };

  const handleDeleteItem = async (type, id) => {
    if (type === 'folder') {
      await supabase.from('folders').delete().eq('id', id);
    } else {
      await supabase.from('notes').delete().eq('id', id);
    }
    fetchData();
  };

  if (loading) return <div className="p-8 text-xs text-gray-400">Carregando...</div>;
  if (!session) return <Auth />;

  if (activeNote) {
    return activeNote.type === 'text' ? (
      <TextNoteEditor note={activeNote} onBack={() => setActiveNote(null)} onSave={handleSaveNote} />
    ) : (
      <TaskNoteEditor note={activeNote} onBack={() => setActiveNote(null)} onSave={handleSaveNote} />
    );
  }

  const currentSubfolders = folders.filter((f) => f.parent_id === currentFolderId);

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onOpenCreateModal={handleOpenCreateModal}
        onSignOut={() => supabase.auth.signOut()}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          folders={folders}
          currentFolderId={currentFolderId}
          onSelectFolder={(id) => setCurrentFolderId(id)}
          isOpen={sidebarOpen}
        />
        <main className="flex-1 overflow-y-auto">
          <FolderGrid
            folders={currentSubfolders}
            notes={notes}
            onOpenFolder={(id) => setCurrentFolderId(id)}
            onOpenNote={(note) => setActiveNote(note)}
            onDeleteItem={handleDeleteItem}
          />
        </main>
      </div>
      <CreateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreateFolder={handleCreateFolder}
      />
    </div>
  );
}