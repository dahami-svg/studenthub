import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  Users, 
  Layers, 
  Calendar, 
  Plus, 
  Sparkles 
} from 'lucide-react';
import { CourseCode, NoteItem, StudyGroup, FlashcardDeck } from '../types';

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateNote: (note: Omit<NoteItem, 'id' | 'likes' | 'downloads' | 'comments'>) => void;
  onCreateGroup: (group: Omit<StudyGroup, 'id' | 'memberCount' | 'members' | 'resources' | 'messages'>) => void;
  onCreateDeck: (deck: FlashcardDeck) => void;
}

export const CreateModal: React.FC<CreateModalProps> = ({
  isOpen,
  onClose,
  onCreateNote,
  onCreateGroup,
  onCreateDeck
}) => {
  const [type, setType] = useState<'note' | 'group' | 'deck'>('note');

  // Note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCourse, setNoteCourse] = useState<CourseCode>('CS101');
  const [noteTags, setNoteTags] = useState('');
  const [noteContent, setNoteContent] = useState('');

  // Group form
  const [groupName, setGroupName] = useState('');
  const [groupCourse, setGroupCourse] = useState<CourseCode>('CS101');
  const [groupDesc, setGroupDesc] = useState('');
  const [groupSchedule, setGroupSchedule] = useState('Tuesdays & Thursdays @ 6:00 PM');
  const [groupLocation, setLocation] = useState('Green Library & Google Meet');

  // Deck form
  const [deckTitle, setDeckTitle] = useState('');
  const [deckCourse, setDeckCourse] = useState<CourseCode>('CS101');
  const [deckDesc, setDeckDesc] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (type === 'note') {
      if (!noteTitle.trim() || !noteContent.trim()) return;
      onCreateNote({
        title: noteTitle,
        course: noteCourse,
        courseName: `${noteCourse} Academic Course`,
        author: 'Alex Rivera',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        date: 'Just now',
        tags: noteTags.split(',').map(t => t.trim()).filter(Boolean),
        content: noteContent,
        fileType: 'md'
      });
    } else if (type === 'group') {
      if (!groupName.trim() || !groupDesc.trim()) return;
      onCreateGroup({
        name: groupName,
        course: groupCourse,
        courseName: `${groupCourse} Course`,
        description: groupDesc,
        maxMembers: 10,
        schedule: groupSchedule,
        tags: ['Student Group', groupCourse],
        isPrivate: false,
        location: groupLocation,
        meetingLink: 'https://meet.google.com/studyhub-new-group'
      });
    } else if (type === 'deck') {
      if (!deckTitle.trim()) return;
      onCreateDeck({
        id: `deck-${Date.now()}`,
        title: deckTitle,
        course: deckCourse,
        description: deckDesc || 'Custom student flashcard deck.',
        createdAt: 'Just now',
        author: 'Alex Rivera',
        cards: [
          { id: 'c-1', front: `Key concept for ${deckTitle}?`, back: 'Definition and core principles.', mastered: false }
        ]
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-indigo-400" />
            <span>Create New Resource</span>
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Type Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setType('note')}
            className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              type === 'note' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Study Note</span>
          </button>

          <button
            onClick={() => setType('group')}
            className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              type === 'group' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Study Group</span>
          </button>

          <button
            onClick={() => setType('deck')}
            className={`py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              type === 'deck' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Flashcard Deck</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {type === 'note' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Note Title</label>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="e.g., Graph Theory & Depth-First Search Cheatsheet"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Course</label>
                  <select
                    value={noteCourse}
                    onChange={(e) => setNoteCourse(e.target.value as CourseCode)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="CS101">CS101</option>
                    <option value="BIO202">BIO202</option>
                    <option value="MATH301">MATH301</option>
                    <option value="PHYS150">PHYS150</option>
                    <option value="ECON110">ECON110</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={noteTags}
                    onChange={(e) => setNoteTags(e.target.value)}
                    placeholder="Algorithms, Exam Prep"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Markdown Content</label>
                <textarea
                  required
                  rows={6}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="# Lecture Summary&#10;&#10;Write main takeaways, equations, or code here..."
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </>
          )}

          {type === 'group' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Group Name</label>
                <input
                  type="text"
                  required
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="e.g., MATH301 Problem Set 5 Circle"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Course</label>
                <select
                  value={groupCourse}
                  onChange={(e) => setGroupCourse(e.target.value as CourseCode)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="CS101">CS101</option>
                  <option value="BIO202">BIO202</option>
                  <option value="MATH301">MATH301</option>
                  <option value="PHYS150">PHYS150</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Description</label>
                <textarea
                  required
                  rows={3}
                  value={groupDesc}
                  onChange={(e) => setGroupDesc(e.target.value)}
                  placeholder="Goals, agenda, and expectations for the study group..."
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </>
          )}

          {type === 'deck' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Deck Title</label>
                <input
                  type="text"
                  required
                  value={deckTitle}
                  onChange={(e) => setDeckTitle(e.target.value)}
                  placeholder="e.g., BIO202 Cell Biology Core Terms"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Course</label>
                <select
                  value={deckCourse}
                  onChange={(e) => setDeckCourse(e.target.value as CourseCode)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="CS101">CS101</option>
                  <option value="BIO202">BIO202</option>
                  <option value="MATH301">MATH301</option>
                  <option value="PHYS150">PHYS150</option>
                </select>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/30"
            >
              Create {type === 'note' ? 'Study Note' : type === 'group' ? 'Study Group' : 'Deck'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
