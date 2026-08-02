import React, { useState, useEffect } from 'react';
import { 
  Timer, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Flame, 
  Award, 
  BarChart2, 
  Clock, 
  Plus, 
  Music, 
  CheckCircle2,
  Coffee,
  Brain
} from 'lucide-react';
import { UserProfile, CourseCode, StudySessionLog } from '../types';

interface FocusTimerViewProps {
  user: UserProfile;
  onLogSession: (session: StudySessionLog) => void;
}

export const FocusTimerView: React.FC<FocusTimerViewProps> = ({ user, onLogSession }) => {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundType, setSoundType] = useState<'off' | 'lofi' | 'rain' | 'cafe'>('off');

  // Log session form state
  const [logTopic, setLogTopic] = useState('');
  const [logCourse, setLogCourse] = useState<CourseCode>('CS101');
  const [logMins, setLogMins] = useState(25);
  const [logQuality, setLogQuality] = useState<'productive' | 'focused' | 'light'>('productive');

  // Web Audio Synth for Ambient Sounds
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [noiseNode, setNoiseNode] = useState<AudioNode | null>(null);

  useEffect(() => {
    let interval: any = null;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsRunning(false);
      if (mode === 'focus') {
        alert('Focus session complete! Great job! Take a 5 minute break.');
        setMode('break');
        setSeconds(5 * 60);
      } else {
        alert('Break over! Ready to lock back in?');
        setMode('focus');
        setSeconds(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds, mode]);

  // Handle Web Audio Ambient Sound Generation
  useEffect(() => {
    if (soundType === 'off') {
      if (noiseNode) {
        try { (noiseNode as any).stop?.(); } catch (e) {}
        setNoiseNode(null);
      }
      return;
    }

    try {
      const ctx = audioCtx || new (window.AudioContext || (window as any).webkitAudioContext)();
      if (!audioCtx) setAudioCtx(ctx);

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Generate soft ambient white/pink noise filter
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = soundType === 'rain' ? 'lowpass' : 'bandpass';
      filter.frequency.value = soundType === 'rain' ? 800 : 400;

      const gain = ctx.createGain();
      gain.gain.value = 0.05;

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
      setNoiseNode(whiteNoise);
    } catch (err) {
      console.error('Audio synth error:', err);
    }

    return () => {
      if (noiseNode) {
        try { (noiseNode as any).stop?.(); } catch (e) {}
      }
    };
  }, [soundType]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleManualLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTopic.trim()) return;

    onLogSession({
      id: `session-${Date.now()}`,
      topic: logTopic,
      course: logCourse,
      durationMinutes: logMins,
      date: 'Today',
      quality: logQuality
    });

    setLogTopic('');
    alert(`Logged ${logMins} minutes of study time! +${logMins * 10} XP earned.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 text-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Deep Work & Focus
            </span>
            <span className="text-xs text-slate-400">Pomodoro Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
            Focus Room & Study Analytics
          </h1>
          <p className="mt-1 text-slate-300 text-sm max-w-2xl">
            Block out distractions with ambient lofi audio, maintain your daily study streak, and log study hours across all your subjects.
          </p>
        </div>

        {/* User Stats Overview */}
        <div className="flex items-center gap-4 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500/20" />
            <div>
              <span className="block text-xs text-slate-400 font-medium">Daily Streak</span>
              <span className="font-bold text-white text-sm">{user.streakDays} Days 🔥</span>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-400" />
            <div>
              <span className="block text-xs text-slate-400 font-medium">Total Hours</span>
              <span className="font-bold text-white text-sm">{user.totalStudyHours} hrs</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* TIMER CANVAS */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
          
          {/* Mode Tabs */}
          <div className="flex gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800 mb-8">
            <button
              onClick={() => { setMode('focus'); setSeconds(25 * 60); setIsRunning(false); }}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'focus' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              🧠 25m Focus Block
            </button>
            <button
              onClick={() => { setMode('break'); setSeconds(5 * 60); setIsRunning(false); }}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === 'break' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ☕ 5m Short Break
            </button>
          </div>

          {/* Big Timer Display */}
          <div className="font-mono text-6xl sm:text-7xl lg:text-8xl font-black text-white tracking-widest my-4 font-sans drop-shadow-lg">
            {formatTime(seconds)}
          </div>

          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-8">
            {mode === 'focus' ? 'Stay Focused • No Distractions' : 'Rest Your Eyes & Stretch'}
          </p>

          {/* Timer Action Buttons */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base transition-all shadow-xl shadow-indigo-600/30"
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
              <span>{isRunning ? 'Pause Timer' : 'Start Focus'}</span>
            </button>

            <button
              onClick={() => { setIsRunning(false); setSeconds(mode === 'focus' ? 25 * 60 : 5 * 60); }}
              className="p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Ambient Sound Selector */}
          <div className="w-full pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-2">
              <Music className="w-4 h-4 text-indigo-400" />
              <span>Ambient Soundscape:</span>
            </span>

            <div className="flex items-center gap-2">
              {[
                { id: 'off', label: 'Mute' },
                { id: 'lofi', label: 'Lo-Fi Beats' },
                { id: 'rain', label: 'Gentle Rain' },
                { id: 'cafe', label: 'Quiet Cafe' }
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSoundType(s.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    soundType === s.id
                      ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 font-semibold'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* LOG STUDY SESSION FORM */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-400" />
              <span>Log Study Session</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">Record completed study blocks to earn XP and level up.</p>
          </div>

          <form onSubmit={handleManualLog} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Topic Studied
              </label>
              <input
                type="text"
                required
                value={logTopic}
                onChange={(e) => setLogTopic(e.target.value)}
                placeholder="e.g., Dijkstra algorithm practice"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Course
                </label>
                <select
                  value={logCourse}
                  onChange={(e) => setLogCourse(e.target.value as CourseCode)}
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
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Minutes
                </label>
                <input
                  type="number"
                  min={5}
                  max={300}
                  value={logMins}
                  onChange={(e) => setLogMins(parseInt(e.target.value) || 25)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Focus Quality
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'productive', label: '🔥 Deep' },
                  { id: 'focused', label: '⚡ Solid' },
                  { id: 'light', label: '☕ Light' }
                ].map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setLogQuality(q.id as any)}
                    className={`py-2 rounded-xl text-xs font-semibold transition-colors ${
                      logQuality === q.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/30 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Log Session & Claim XP</span>
            </button>
          </form>

          {/* Weekly Hours Bar Breakdown */}
          <div className="pt-4 border-t border-slate-800">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
              Weekly Hour Distribution:
            </span>
            <div className="space-y-2 text-xs">
              {[
                { course: 'CS101', hours: 32, pct: 75, color: 'bg-indigo-500' },
                { course: 'MATH301', hours: 24, pct: 55, color: 'bg-sky-500' },
                { course: 'BIO202', hours: 18, pct: 40, color: 'bg-emerald-500' },
                { course: 'PHYS150', hours: 10.5, pct: 25, color: 'bg-amber-500' }
              ].map((b) => (
                <div key={b.course} className="space-y-1">
                  <div className="flex justify-between text-slate-300">
                    <span className="font-mono font-bold">{b.course}</span>
                    <span>{b.hours} hrs</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className={`${b.color} h-full`} style={{ width: `${b.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
