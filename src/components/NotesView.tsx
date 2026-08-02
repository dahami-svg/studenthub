import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  ThumbsUp, 
  Download, 
  MessageSquare, 
  BookOpen, 
  Tag, 
  Plus, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  HelpCircle,
  Share2,
  Clock,
  User,
  Loader2,
  Award
} from 'lucide-react';
import { NoteItem, CourseCode, QuizQuestion } from '../types';

interface NotesViewProps {
  notes: NoteItem[];
  selectedCourse: CourseCode | 'ALL';
  setSelectedCourse: (course: CourseCode | 'ALL') => void;
  onLikeNote: (noteId: string) => void;
  onAddComment: (noteId: string, text: string) => void;
  onOpenCreateNote: () => void;
  onUpdateNoteWithAi: (noteId: string, summary: string, takeaways: string[], quiz: QuizQuestion[]) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  notes,
  selectedCourse,
  setSelectedCourse,
  onLikeNote,
  onAddComment,
  onOpenCreateNote,
  onUpdateNoteWithAi
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeNote, setActiveNote] = useState<NoteItem | null>(null);
  const [activeTab, setActiveTab] = useState<'content' | 'summary' | 'quiz' | 'comments'>('content');
  
  // AI Generation State
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [commentInput, setCommentInput] = useState('');

  // Interactive Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  // Filter Logic
  const filteredNotes = notes.filter((note) => {
    const matchesCourse = selectedCourse === 'ALL' || note.course === selectedCourse;
    const matchesSearch = 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !activeTag || note.tags.includes(activeTag);
    return matchesCourse && matchesSearch && matchesTag;
  });

  // Extract unique tags
  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags)));

  // Generate AI Summary & Practice Quiz
  const handleGenerateAiSummary = async (note: NoteItem) => {
    setIsSummarizing(true);
    try {
      const res = await fetch('/api/gemini/summarize-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: note.title,
          content: note.content,
          course: note.course
        })
      });

      if (!res.ok) throw new Error('Failed to summarize note');
      const data = await res.json();

      onUpdateNoteWithAi(
        note.id, 
        data.summary || 'Summary generated.', 
        data.keyTakeaways || [], 
        data.quizQuestions || []
      );

      // Update local active note
      setActiveNote(prev => prev ? {
        ...prev,
        summary: data.summary,
        keyTakeaways: data.keyTakeaways,
        aiGeneratedQuiz: data.quizQuestions
      } : null);

      setActiveTab('summary');
    } catch (err) {
      console.error(err);
      alert('Could not generate AI summary. Check server logs or Gemini key.');
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleQuizAnswer = (qIndex: number, optionIdx: number) => {
    if (submittedQuiz) return;
    setSelectedAnswers(prev => ({ ...prev, [qIndex]: optionIdx }));
  };

  const calculateScore = (quiz: QuizQuestion[]) => {
    let score = 0;
    quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answerIndex) score += 1;
    });
    return score;
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !activeNote) return;
    onAddComment(activeNote.id, commentInput);
    setCommentInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Top Banner / Hero */}
      <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 text-slate-100 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Peer Shared Knowledge
              </span>
              <span className="text-xs text-slate-400">Verified Academic Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
              Collaborative Study Notes & AI Summarizer
            </h1>
            <p className="mt-1 text-slate-300 text-sm max-w-2xl">
              Access lecture summaries, textbook breakdowns, and code snippets uploaded by top students. Use Gemini AI to auto-extract key takeaways & practice quizzes instantly.
            </p>
          </div>
          <button
            onClick={onOpenCreateNote}
            className="self-start md:self-center shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Study Note</span>
          </button>
        </div>
      </div>

      {/* Search & Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {/* Search Field */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search notes by title, topic, or author..."
            className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>

        {/* Tag Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          <span className="text-xs text-slate-500 font-medium shrink-0 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Tags:
          </span>
          <button
            onClick={() => setActiveTag(null)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              !activeTag ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            All
          </button>
          {allTags.slice(0, 6).map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                activeTag === tag
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Note Grid */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/60 rounded-2xl border border-slate-800">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-slate-300 font-semibold text-lg">No notes found</h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto mt-1">
            Try adjusting your course filter or search keywords, or be the first to upload a note!
          </p>
          <button
            onClick={onOpenCreateNote}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-500 transition-colors"
          >
            Upload New Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-slate-900/90 border border-slate-800/90 hover:border-indigo-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-indigo-500/5 group"
            >
              <div>
                {/* Note Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {note.course}
                  </span>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{note.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 
                  onClick={() => { setActiveNote(note); setActiveTab('content'); }}
                  className="font-bold text-slate-100 text-lg group-hover:text-indigo-300 transition-colors cursor-pointer line-clamp-2"
                >
                  {note.title}
                </h3>

                {/* Author Info */}
                <div className="flex items-center gap-2 mt-3 mb-3">
                  <img
                    src={note.authorAvatar}
                    alt={note.author}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-xs text-slate-400 font-medium">{note.author}</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {note.tags.map((t) => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Preview text */}
                <p className="text-slate-400 text-xs line-clamp-3 mb-4 leading-relaxed bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/50 font-mono">
                  {note.summary || note.content.slice(0, 180)}...
                </p>
              </div>

              {/* Note Footer Actions */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <button
                    onClick={() => onLikeNote(note.id)}
                    className={`flex items-center gap-1 hover:text-indigo-400 transition-colors ${
                      note.isLiked ? 'text-indigo-400 font-semibold' : ''
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${note.isLiked ? 'fill-indigo-400/20' : ''}`} />
                    <span>{note.likes}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <Download className="w-3.5 h-3.5" />
                    <span>{note.downloads}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{note.comments.length}</span>
                  </div>
                </div>

                <button
                  onClick={() => { setActiveNote(note); setActiveTab('content'); }}
                  className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  <span>Open Note</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Note View Modal */}
      {activeNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-start justify-between gap-4 bg-slate-900/90">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {activeNote.course}
                  </span>
                  <span className="text-xs text-slate-400">{activeNote.courseName}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{activeNote.title}</h2>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <img src={activeNote.authorAvatar} alt={activeNote.author} className="w-5 h-5 rounded-full object-cover" />
                    <span className="text-slate-300">{activeNote.author}</span>
                  </div>
                  <span>•</span>
                  <span>{activeNote.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleGenerateAiSummary(activeNote)}
                  disabled={isSummarizing}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50"
                >
                  {isSummarizing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  )}
                  <span>{activeNote.summary ? 'Re-Run AI Summary' : 'AI Summarize & Quiz'}</span>
                </button>
                <button
                  onClick={() => setActiveNote(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-950/50 px-5 gap-6 text-sm font-medium">
              <button
                onClick={() => setActiveTab('content')}
                className={`py-3 border-b-2 transition-colors ${
                  activeTab === 'content'
                    ? 'border-indigo-500 text-indigo-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Full Markdown Content
              </button>
              <button
                onClick={() => setActiveTab('summary')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'summary'
                    ? 'border-indigo-500 text-indigo-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>AI Takeaways</span>
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'quiz'
                    ? 'border-indigo-500 text-indigo-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Practice Quiz {activeNote.aiGeneratedQuiz ? `(${activeNote.aiGeneratedQuiz.length})` : ''}</span>
              </button>
              <button
                onClick={() => setActiveTab('comments')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'comments'
                    ? 'border-indigo-500 text-indigo-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Discussion ({activeNote.comments.length})</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 text-slate-200 space-y-6">
              
              {/* CONTENT TAB */}
              {activeTab === 'content' && (
                <div className="prose prose-invert max-w-none font-sans text-sm leading-relaxed whitespace-pre-wrap bg-slate-950/60 p-6 rounded-xl border border-slate-800/80">
                  {activeNote.content}
                </div>
              )}

              {/* AI SUMMARY TAB */}
              {activeTab === 'summary' && (
                <div className="space-y-6">
                  {activeNote.summary ? (
                    <>
                      <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30">
                        <div className="flex items-center gap-2 mb-2 text-indigo-300 font-semibold text-sm">
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>Executive AI Summary</span>
                        </div>
                        <p className="text-slate-200 text-sm leading-relaxed">{activeNote.summary}</p>
                      </div>

                      {activeNote.keyTakeaways && activeNote.keyTakeaways.length > 0 && (
                        <div>
                          <h4 className="text-slate-100 font-semibold text-sm mb-3">Key Exam Takeaways:</h4>
                          <ul className="space-y-2">
                            {activeNote.keyTakeaways.map((takeaway, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-sm">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span className="text-slate-200">{takeaway}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <Sparkles className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
                      <h3 className="text-white font-semibold">No AI Summary generated yet</h3>
                      <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto">
                        Click the button below to ask Gemini AI to analyze this study note and generate key exam takeaways.
                      </p>
                      <button
                        onClick={() => handleGenerateAiSummary(activeNote)}
                        disabled={isSummarizing}
                        className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all"
                      >
                        {isSummarizing ? 'Analyzing with Gemini...' : 'Generate AI Summary Now'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* QUIZ TAB */}
              {activeTab === 'quiz' && (
                <div className="space-y-6">
                  {activeNote.aiGeneratedQuiz && activeNote.aiGeneratedQuiz.length > 0 ? (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-white text-base">Practice Quiz for {activeNote.title}</h4>
                        {submittedQuiz && (
                          <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-sm border border-emerald-500/30">
                            Score: {calculateScore(activeNote.aiGeneratedQuiz)} / {activeNote.aiGeneratedQuiz.length}
                          </div>
                        )}
                      </div>

                      <div className="space-y-6">
                        {activeNote.aiGeneratedQuiz.map((q, qIdx) => {
                          const isCorrect = selectedAnswers[qIdx] === q.answerIndex;
                          const hasAnswered = selectedAnswers[qIdx] !== undefined;

                          return (
                            <div key={q.id || qIdx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
                              <p className="font-semibold text-slate-100 text-sm">
                                {qIdx + 1}. {q.question}
                              </p>

                              <div className="grid grid-cols-1 gap-2">
                                {q.options.map((opt, optIdx) => {
                                  const isSelected = selectedAnswers[qIdx] === optIdx;
                                  let btnClass = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800';

                                  if (submittedQuiz) {
                                    if (optIdx === q.answerIndex) {
                                      btnClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold';
                                    } else if (isSelected && optIdx !== q.answerIndex) {
                                      btnClass = 'bg-rose-950/80 border-rose-500 text-rose-200';
                                    }
                                  } else if (isSelected) {
                                    btnClass = 'bg-indigo-600/30 border-indigo-500 text-indigo-200 font-semibold';
                                  }

                                  return (
                                    <button
                                      key={optIdx}
                                      onClick={() => handleQuizAnswer(qIdx, optIdx)}
                                      disabled={submittedQuiz}
                                      className={`p-3 rounded-lg border text-left text-sm transition-all flex items-center justify-between ${btnClass}`}
                                    >
                                      <span>{opt}</span>
                                      {submittedQuiz && optIdx === q.answerIndex && (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                      )}
                                      {submittedQuiz && isSelected && optIdx !== q.answerIndex && (
                                        <XCircle className="w-4 h-4 text-rose-400" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>

                              {submittedQuiz && (
                                <p className="text-xs text-slate-400 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 mt-2">
                                  <span className="font-semibold text-slate-300">Explanation:</span> {q.explanation}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-6 flex justify-end gap-3">
                        {submittedQuiz ? (
                          <button
                            onClick={() => { setSubmittedQuiz(false); setSelectedAnswers({}); }}
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-xl"
                          >
                            Retake Quiz
                          </button>
                        ) : (
                          <button
                            onClick={() => setSubmittedQuiz(true)}
                            className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-emerald-600/20"
                          >
                            Submit Quiz & Check Answers
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <HelpCircle className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
                      <h3 className="text-white font-semibold">No Quiz generated yet</h3>
                      <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto">
                        Generate an AI summary above to automatically construct an interactive quiz for this note!
                      </p>
                      <button
                        onClick={() => handleGenerateAiSummary(activeNote)}
                        disabled={isSummarizing}
                        className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all"
                      >
                        Generate AI Quiz
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* COMMENTS TAB */}
              {activeTab === 'comments' && (
                <div className="space-y-6">
                  <form onSubmit={handlePostComment} className="flex items-center gap-3">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="Ask a question about this note or leave feedback..."
                      className="flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-colors shrink-0"
                    >
                      Post Comment
                    </button>
                  </form>

                  <div className="space-y-3">
                    {activeNote.comments.length === 0 ? (
                      <p className="text-slate-500 text-sm text-center py-8">
                        No comments yet. Be the first to ask a question!
                      </p>
                    ) : (
                      activeNote.comments.map((comment) => (
                        <div key={comment.id} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
                          <img src={comment.avatar} alt={comment.author} className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-white text-xs">{comment.author}</span>
                              <span className="text-[11px] text-slate-500">{comment.date}</span>
                            </div>
                            <p className="text-slate-300 text-sm mt-1">{comment.text}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => onLikeNote(activeNote.id)}
                  className={`flex items-center gap-1.5 hover:text-indigo-400 transition-colors ${
                    activeNote.isLiked ? 'text-indigo-400 font-semibold' : ''
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{activeNote.likes} Likes</span>
                </button>
                <span>•</span>
                <span>{activeNote.downloads} Downloads</span>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Note link copied to clipboard!');
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors font-medium"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Note</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
