import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { NotesView } from './components/NotesView';
import { StudyGroupsView } from './components/StudyGroupsView';
import { TutoringView } from './components/TutoringView';
import { AiTutorChatView } from './components/AiTutorChatView';
import { FlashcardsView } from './components/FlashcardsView';
import { FocusTimerView } from './components/FocusTimerView';
import { CreateModal } from './components/CreateModal';
import { SearchModal } from './components/SearchModal';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';

import {
  INITIAL_USER,
  INITIAL_NOTES,
  INITIAL_STUDY_GROUPS,
  INITIAL_TUTORS,
  INITIAL_BOOKINGS,
  INITIAL_CHANNELS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_DECKS
} from './data/initialData';

import {
  NoteItem,
  StudyGroup,
  PeerTutor,
  TutoringBooking,
  ChatChannel,
  ChatMessage,
  FlashcardDeck,
  UserProfile,
  CourseCode,
  QuizQuestion,
  StudySessionLog
} from './types';

type AuthPage = 'login' | 'signup' | 'app';

export default function App() {
  const [authPage, setAuthPage] = useState<AuthPage>('login');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [notes, setNotes] = useState<NoteItem[]>(INITIAL_NOTES);
  const [groups, setGroups] = useState<StudyGroup[]>(INITIAL_STUDY_GROUPS);
  const [tutors, setTutors] = useState<PeerTutor[]>(INITIAL_TUTORS);
  const [bookings, setBookings] = useState<TutoringBooking[]>(INITIAL_BOOKINGS);
  const [channels, setChannels] = useState<ChatChannel[]>(INITIAL_CHANNELS);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(INITIAL_CHAT_MESSAGES);
  const [decks, setDecks] = useState<FlashcardDeck[]>(INITIAL_DECKS);

  const [activeTab, setActiveTab] = useState<string>('notes');
  const [selectedCourse, setSelectedCourse] = useState<CourseCode | 'ALL'>('ALL');

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Note Handlers
  const handleLikeNote = (noteId: string) => {
    setNotes(prev => prev.map(n => {
      if (n.id === noteId) {
        const isLiked = !n.isLiked;
        return {
          ...n,
          isLiked,
          likes: isLiked ? n.likes + 1 : n.likes - 1
        };
      }
      return n;
    }));
  };

  const handleAddComment = (noteId: string, text: string) => {
    setNotes(prev => prev.map(n => {
      if (n.id === noteId) {
        return {
          ...n,
          comments: [
            ...n.comments,
            {
              id: `c-${Date.now()}`,
              author: user.name,
              avatar: user.avatar,
              text,
              date: 'Just now',
              likes: 0
            }
          ]
        };
      }
      return n;
    }));
  };

  const handleUpdateNoteWithAi = (
    noteId: string,
    summary: string,
    takeaways: string[],
    quiz: QuizQuestion[]
  ) => {
    setNotes(prev => prev.map(n => {
      if (n.id === noteId) {
        return {
          ...n,
          summary,
          keyTakeaways: takeaways,
          aiGeneratedQuiz: quiz
        };
      }
      return n;
    }));
    // Award XP to user for using AI study tools
    setUser(u => ({ ...u, xpPoints: u.xpPoints + 50 }));
  };

  const handleCreateNote = (noteData: Omit<NoteItem, 'id' | 'likes' | 'downloads' | 'comments'>) => {
    const newNote: NoteItem = {
      ...noteData,
      id: `note-${Date.now()}`,
      likes: 1,
      downloads: 0,
      comments: []
    };
    setNotes(prev => [newNote, ...prev]);
    setUser(u => ({ ...u, xpPoints: u.xpPoints + 100 }));
  };

  // Group Handlers
  const handleJoinGroup = (groupId: string) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId) {
        const isJoined = !g.isJoined;
        return {
          ...g,
          isJoined,
          memberCount: isJoined ? g.memberCount + 1 : g.memberCount - 1
        };
      }
      return g;
    }));
  };

  const handleAddGroupMessage = (groupId: string, text: string) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId) {
        return {
          ...g,
          messages: [
            ...g.messages,
            {
              id: `msg-${Date.now()}`,
              sender: user.name,
              avatar: user.avatar,
              text,
              timestamp: 'Just now'
            }
          ]
        };
      }
      return g;
    }));
  };

  const handleCreateGroup = (
    groupData: Omit<StudyGroup, 'id' | 'memberCount' | 'members' | 'resources' | 'messages'>
  ) => {
    const newGroup: StudyGroup = {
      ...groupData,
      id: `group-${Date.now()}`,
      memberCount: 1,
      isJoined: true,
      members: [
        {
          id: 'u-1',
          name: user.name,
          avatar: user.avatar,
          role: 'leader',
          status: 'online'
        }
      ],
      resources: [],
      messages: []
    };
    setGroups(prev => [newGroup, ...prev]);
    setUser(u => ({ ...u, xpPoints: u.xpPoints + 150 }));
  };

  // Tutoring Booking Handlers
  const handleBookSession = (booking: Omit<TutoringBooking, 'id'>) => {
    const newBooking: TutoringBooking = {
      ...booking,
      id: `book-${Date.now()}`
    };
    setBookings(prev => [newBooking, ...prev]);
    setUser(u => ({ ...u, xpPoints: u.xpPoints + 75 }));
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  // Chat Handlers
  const handleSendChatMessage = (
    channelId: string,
    text: string,
    isAiResponse?: boolean,
    codeSnippet?: { language: string; code: string }
  ) => {
    const newMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      channelId,
      senderName: isAiResponse ? 'StudyHub AI Tutor' : user.name,
      senderAvatar: isAiResponse
        ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150'
        : user.avatar,
      text,
      timestamp: 'Just now',
      isAi: isAiResponse,
      codeSnippet
    };

    setMessages(prev => ({
      ...prev,
      [channelId]: [...(prev[channelId] || []), newMsg]
    }));
  };

  const handleSaveAsNote = (title: string, content: string, course: CourseCode) => {
    handleCreateNote({
      title,
      course,
      courseName: `${course} Course`,
      author: 'StudyHub AI Tutor',
      authorAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150',
      date: 'Just now',
      tags: ['AI Tutor', 'Saved Chat'],
      content,
      fileType: 'md'
    });
    alert('Saved AI solution directly as a new Study Note!');
  };

  const handleSaveAsFlashcards = (topic: string, course: CourseCode) => {
    setActiveTab('flashcards');
  };

  // Flashcards Handlers
  const handleCreateDeck = (deck: FlashcardDeck) => {
    setDecks(prev => [deck, ...prev]);
    setUser(u => ({ ...u, xpPoints: u.xpPoints + 120 }));
  };

  // Log Study Session
  const handleLogSession = (sessionLog: StudySessionLog) => {
    setUser(u => ({
      ...u,
      totalStudyHours: Math.round((u.totalStudyHours + sessionLog.durationMinutes / 60) * 10) / 10,
      xpPoints: u.xpPoints + sessionLog.durationMinutes * 10
    }));
  };

  const handleLogin = (email: string, _password: string) => {
    setUser(u => ({ ...u, email }));
    setAuthPage('app');
  };

  const handleSignup = (name: string, email: string, _password: string, university: string) => {
    setUser(u => ({ ...u, name, email, university }));
    setAuthPage('app');
  };

  const handleLogout = () => {
    setAuthPage('signup');
  };

  if (authPage === 'login') {
    return <LoginPage onLogin={handleLogin} onGoToSignup={() => setAuthPage('signup')} />;
  }

  if (authPage === 'signup') {
    return <SignupPage onSignup={handleSignup} onGoToLogin={() => setAuthPage('login')} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">

      {/* Header Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCourse={selectedCourse}
        setSelectedCourse={setSelectedCourse}
        user={user}
        onOpenCreate={() => setIsCreateModalOpen(true)}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Active Tab View */}
      <main className="pb-16">
        {activeTab === 'notes' && (
          <NotesView
            notes={notes}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            onLikeNote={handleLikeNote}
            onAddComment={handleAddComment}
            onOpenCreateNote={() => setIsCreateModalOpen(true)}
            onUpdateNoteWithAi={handleUpdateNoteWithAi}
          />
        )}

        {activeTab === 'groups' && (
          <StudyGroupsView
            groups={groups}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            onJoinGroup={handleJoinGroup}
            onAddGroupMessage={handleAddGroupMessage}
            onOpenCreateGroup={() => setIsCreateModalOpen(true)}
          />
        )}

        {activeTab === 'booking' && (
          <TutoringView
            tutors={tutors}
            bookings={bookings}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            onBookSession={handleBookSession}
            onCancelBooking={handleCancelBooking}
          />
        )}

        {activeTab === 'chat' && (
          <AiTutorChatView
            channels={channels}
            messages={messages}
            onSendMessage={handleSendChatMessage}
            onSaveAsNote={handleSaveAsNote}
            onSaveAsFlashcards={handleSaveAsFlashcards}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            decks={decks}
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            onCreateDeck={handleCreateDeck}
          />
        )}

        {activeTab === 'focus' && (
          <FocusTimerView
            user={user}
            onLogSession={handleLogSession}
          />
        )}
      </main>

      {/* Global Modals */}
      <CreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateNote={handleCreateNote}
        onCreateGroup={handleCreateGroup}
        onCreateDeck={handleCreateDeck}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        notes={notes}
        groups={groups}
        tutors={tutors}
        decks={decks}
        onSelectTab={setActiveTab}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/60 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 StudyHub Academic Platform • Powered by Gemini AI Core</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Stanford • CS101 • BIO202 • MATH301</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
