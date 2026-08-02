import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  BookOpen, 
  Users, 
  Calendar, 
  Layers, 
  ChevronRight, 
  Sparkles 
} from 'lucide-react';
import { NoteItem, StudyGroup, PeerTutor, FlashcardDeck } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: NoteItem[];
  groups: StudyGroup[];
  tutors: PeerTutor[];
  decks: FlashcardDeck[];
  onSelectTab: (tab: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  notes,
  groups,
  tutors,
  decks,
  onSelectTab
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredNotes = query ? notes.filter(n => n.title.toLowerCase().includes(query.toLowerCase()) || n.course.toLowerCase().includes(query.toLowerCase())) : [];
  const filteredGroups = query ? groups.filter(g => g.name.toLowerCase().includes(query.toLowerCase()) || g.course.toLowerCase().includes(query.toLowerCase())) : [];
  const filteredTutors = query ? tutors.filter(t => t.name.toLowerCase().includes(query.toLowerCase()) || t.major.toLowerCase().includes(query.toLowerCase())) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl space-y-0">
        
        {/* Search Field */}
        <div className="relative border-b border-slate-800 p-4 bg-slate-900">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, study groups, peer tutors, flashcard decks..."
            className="w-full pl-11 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-4">
          {!query ? (
            <div className="py-8 text-center text-slate-500 text-xs">
              Type keywords like <span className="text-indigo-300 font-mono">Dijkstra</span>, <span className="text-indigo-300 font-mono">CS101</span>, or <span className="text-indigo-300 font-mono">Calculus</span> to search across StudyHub.
            </div>
          ) : (
            <>
              {/* Notes Results */}
              {filteredNotes.length > 0 && (
                <div>
                  <span className="text-[11px] uppercase font-semibold text-slate-500 tracking-wider block mb-2">
                    Study Notes ({filteredNotes.length})
                  </span>
                  <div className="space-y-1">
                    {filteredNotes.map(n => (
                      <div
                        key={n.id}
                        onClick={() => { onSelectTab('notes'); onClose(); }}
                        className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/50 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                          <div>
                            <span className="font-semibold text-xs text-white block">{n.title}</span>
                            <span className="text-[11px] text-slate-400">{n.course} • {n.author}</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Study Groups Results */}
              {filteredGroups.length > 0 && (
                <div>
                  <span className="text-[11px] uppercase font-semibold text-slate-500 tracking-wider block mb-2">
                    Study Groups ({filteredGroups.length})
                  </span>
                  <div className="space-y-1">
                    {filteredGroups.map(g => (
                      <div
                        key={g.id}
                        onClick={() => { onSelectTab('groups'); onClose(); }}
                        className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/50 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Users className="w-4 h-4 text-indigo-400 shrink-0" />
                          <div>
                            <span className="font-semibold text-xs text-white block">{g.name}</span>
                            <span className="text-[11px] text-slate-400">{g.course} • {g.schedule}</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tutors Results */}
              {filteredTutors.length > 0 && (
                <div>
                  <span className="text-[11px] uppercase font-semibold text-slate-500 tracking-wider block mb-2">
                    Peer Tutors ({filteredTutors.length})
                  </span>
                  <div className="space-y-1">
                    {filteredTutors.map(t => (
                      <div
                        key={t.id}
                        onClick={() => { onSelectTab('booking'); onClose(); }}
                        className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-indigo-500/50 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img src={t.avatar} alt={t.name} className="w-7 h-7 rounded-full object-cover shrink-0" />
                          <div>
                            <span className="font-semibold text-xs text-white block">{t.name}</span>
                            <span className="text-[11px] text-slate-400">{t.major} • Rating: {t.rating}★</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredNotes.length === 0 && filteredGroups.length === 0 && filteredTutors.length === 0 && (
                <div className="py-8 text-center text-slate-500 text-xs">
                  No matching resources found for "{query}".
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex justify-between items-center">
          <span>Press ESC to close</span>
          <span className="font-mono text-indigo-400">StudyHub Academic Index</span>
        </div>

      </div>
    </div>
  );
};
