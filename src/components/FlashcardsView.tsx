import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  Plus, 
  RotateCw, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Loader2, 
  Award,
  BookOpen
} from 'lucide-react';
import { FlashcardDeck, CourseCode, Flashcard } from '../types';

interface FlashcardsViewProps {
  decks: FlashcardDeck[];
  selectedCourse: CourseCode | 'ALL';
  setSelectedCourse: (course: CourseCode | 'ALL') => void;
  onCreateDeck: (deck: FlashcardDeck) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  decks,
  selectedCourse,
  setSelectedCourse,
  onCreateDeck
}) => {
  const [activeDeck, setActiveDeck] = useState<FlashcardDeck | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredMap, setMasteredMap] = useState<Record<string, boolean>>({});

  // AI Generator Modal State
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const [aiCourse, setAiCourse] = useState<CourseCode>('CS101');
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredDecks = decks.filter(
    (d) => selectedCourse === 'ALL' || d.course === selectedCourse
  );

  const handleGenerateAiDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim()) return;

    setIsGenerating(true);
    try {
      const res = await fetch('/api/gemini/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: aiTopic,
          course: aiCourse,
          count: 5
        })
      });

      if (!res.ok) throw new Error('Failed to generate flashcards');
      const data = await res.json();

      const newDeck: FlashcardDeck = {
        id: `deck-${Date.now()}`,
        title: `${aiTopic} (${aiCourse})`,
        course: aiCourse,
        description: `AI-generated flashcard deck powered by Gemini 3.6 Flash for ${aiTopic}.`,
        createdAt: 'Just now',
        author: 'Gemini AI',
        cards: data.cards || []
      };

      onCreateDeck(newDeck);
      setIsAiModalOpen(false);
      setAiTopic('');
      setActiveDeck(newDeck);
      setCardIndex(0);
      setIsFlipped(false);
    } catch (err) {
      console.error(err);
      alert('Failed to generate flashcards. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const currentCard = activeDeck?.cards[cardIndex];

  const handleNext = () => {
    if (!activeDeck) return;
    setIsFlipped(false);
    if (cardIndex < activeDeck.cards.length - 1) {
      setCardIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (cardIndex > 0) {
      setCardIndex(prev => prev - 1);
    }
  };

  const toggleMastered = (cardId: string) => {
    setMasteredMap(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Banner */}
      <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 text-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Spaced Repetition & AI Decks
            </span>
            <span className="text-xs text-slate-400">Active Recall Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
            AI-Powered Flashcards & Memory Decks
          </h1>
          <p className="mt-1 text-slate-300 text-sm max-w-2xl">
            Test your active recall with interactive flip cards or ask Gemini AI to generate custom exam study decks for any topic in seconds!
          </p>
        </div>

        <button
          onClick={() => setIsAiModalOpen(true)}
          className="self-start md:self-center shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Generate Deck with AI</span>
        </button>
      </div>

      {/* Decks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDecks.map((deck) => (
          <div
            key={deck.id}
            className="bg-slate-900/90 border border-slate-800/90 hover:border-indigo-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-indigo-500/5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {deck.course}
                </span>
                <span className="text-xs text-slate-500">{deck.createdAt}</span>
              </div>

              <h3 className="font-bold text-white text-lg mb-2">{deck.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-4">
                {deck.description}
              </p>

              <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60 mb-4">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>{deck.cards.length} Cards in Deck</span>
                <span className="ml-auto text-slate-500">Author: {deck.author}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setActiveDeck(deck);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Start Practice Deck</span>
            </button>
          </div>
        ))}
      </div>

      {/* Interactive Deck Player Modal */}
      {activeDeck && currentCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl flex flex-col space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {activeDeck.course}
                </span>
                <h3 className="font-bold text-white text-lg mt-1">{activeDeck.title}</h3>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-slate-400">
                  Card {cardIndex + 1} of {activeDeck.cards.length}
                </span>
                <button
                  onClick={() => setActiveDeck(null)}
                  className="p-1 rounded-lg hover:bg-slate-800 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
              <div
                className="bg-indigo-500 h-full transition-all duration-300"
                style={{ width: `${((cardIndex + 1) / activeDeck.cards.length) * 100}%` }}
              />
            </div>

            {/* FLIP CARD CANVAS */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-[260px] bg-gradient-to-b from-slate-950 to-slate-900 border-2 border-indigo-500/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer shadow-xl relative transition-all transform hover:scale-[1.01]"
            >
              <span className="absolute top-4 left-4 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-indigo-300">
                {isFlipped ? 'Answer (Back)' : 'Question (Front)'}
              </span>

              <p className="text-lg sm:text-xl font-medium text-slate-100 leading-relaxed max-w-lg">
                {isFlipped ? currentCard.back : currentCard.front}
              </p>

              <span className="absolute bottom-4 text-xs text-slate-500 flex items-center gap-1">
                <RotateCw className="w-3 h-3" /> Click card to flip
              </span>
            </div>

            {/* Player Controls */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handlePrev}
                disabled={cardIndex === 0}
                className="flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-semibold"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                onClick={() => toggleMastered(currentCard.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  masteredMap[currentCard.id]
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{masteredMap[currentCard.id] ? 'Mastered ✓' : 'Mark as Mastered'}</span>
              </button>

              <button
                onClick={handleNext}
                disabled={cardIndex === activeDeck.cards.length - 1}
                className="flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold shadow-md shadow-indigo-600/30"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* AI Deck Generator Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-5">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-white text-base">Generate Flashcards with AI</h3>
              </div>
              <button onClick={() => setIsAiModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleGenerateAiDeck} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Course
                </label>
                <select
                  value={aiCourse}
                  onChange={(e) => setAiCourse(e.target.value as CourseCode)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="CS101">CS101 - Data Structures</option>
                  <option value="BIO202">BIO202 - Cell Biology</option>
                  <option value="MATH301">MATH301 - Calculus</option>
                  <option value="PHYS150">PHYS150 - Physics</option>
                  <option value="ECON110">ECON110 - Economics</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Study Topic or Key Terms
                </label>
                <input
                  type="text"
                  required
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="e.g., Dijkstra's algorithm, Krebs Cycle, Big-O Notation"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAiModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 shadow-md shadow-indigo-600/30"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
                  <span>{isGenerating ? 'Generating...' : 'Build Flashcard Deck'}</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
