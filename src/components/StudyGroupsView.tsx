import React, { useState } from 'react';
import { 
  Users, 
  Video, 
  MapPin, 
  Calendar, 
  Plus, 
  MessageSquare, 
  FileText, 
  Link as LinkIcon, 
  Send, 
  X, 
  Check, 
  Globe, 
  Lock, 
  Play, 
  Pause, 
  RotateCcw,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { StudyGroup, CourseCode, GroupMessage, ResourceLink } from '../types';

interface StudyGroupsViewProps {
  groups: StudyGroup[];
  selectedCourse: CourseCode | 'ALL';
  setSelectedCourse: (course: CourseCode | 'ALL') => void;
  onJoinGroup: (groupId: string) => void;
  onAddGroupMessage: (groupId: string, text: string) => void;
  onOpenCreateGroup: () => void;
}

export const StudyGroupsView: React.FC<StudyGroupsViewProps> = ({
  groups,
  selectedCourse,
  setSelectedCourse,
  onJoinGroup,
  onAddGroupMessage,
  onOpenCreateGroup
}) => {
  const [activeGroup, setActiveGroup] = useState<StudyGroup | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [activeRoomTab, setActiveRoomTab] = useState<'chat' | 'resources' | 'members' | 'notes'>('chat');
  
  // Timer State for Virtual Study Room
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Scratchpad state
  const [scratchpad, setScratchpad] = useState('# Collaborative Group Scratchpad\n\n- Key Topics for Today:\n1. Dijkstra vs Bellman-Ford\n2. Homework Problem 3 review\n\n*Type notes here together!*');

  React.useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const filteredGroups = groups.filter((g) => {
    return selectedCourse === 'ALL' || g.course === selectedCourse;
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeGroup) return;
    onAddGroupMessage(activeGroup.id, chatInput);
    setChatInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Banner */}
      <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 text-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Virtual & In-Person Circles
            </span>
            <span className="text-xs text-slate-400">Peer Accountability</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
            Collaborative Study Groups & Live Rooms
          </h1>
          <p className="mt-1 text-slate-300 text-sm max-w-2xl">
            Join student study groups for your courses, launch virtual study rooms with integrated Pomodoro timers, share problem sets, and chat in real-time.
          </p>
        </div>
        <button
          onClick={onOpenCreateGroup}
          className="self-start md:self-center shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>Form Study Group</span>
        </button>
      </div>

      {/* Group Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group) => (
          <div
            key={group.id}
            className="bg-slate-900/90 border border-slate-800/90 hover:border-indigo-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-indigo-500/5"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {group.course}
                </span>
                <div className="flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                  {group.isPrivate ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                  <span>{group.isPrivate ? 'Invite Only' : 'Open Group'}</span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-bold text-slate-100 text-lg mb-2">{group.name}</h3>
              <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">
                {group.description}
              </p>

              {/* Info Badges */}
              <div className="space-y-2 mb-4 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{group.schedule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="truncate">{group.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{group.memberCount} / {group.maxMembers} Members</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {group.tags.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={() => onJoinGroup(group.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  group.isJoined
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                {group.isJoined ? 'Joined ✓' : 'Join Circle'}
              </button>

              <button
                onClick={() => setActiveGroup(group)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-md shadow-indigo-600/20"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Enter Live Room</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Active Group Live Room Modal */}
      {activeGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-800 bg-slate-900/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {activeGroup.course}
                  </span>
                  <span className="text-xs text-slate-400">{activeGroup.location}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{activeGroup.name}</h2>
              </div>

              {/* Group Virtual Timer & Meeting Link */}
              <div className="flex items-center gap-3">
                {/* Virtual Pomodoro */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-sm text-indigo-400">
                  <span className="font-bold">{formatTimer(timerSeconds)}</span>
                  <button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="p-1 hover:text-white transition-colors"
                  >
                    {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => { setIsTimerRunning(false); setTimerSeconds(25 * 60); }}
                    className="p-1 hover:text-white transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                </div>

                {activeGroup.meetingLink && (
                  <a
                    href={activeGroup.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all shadow-md shadow-emerald-600/20"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Launch Google Meet</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                <button
                  onClick={() => setActiveGroup(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sub-nav */}
            <div className="flex border-b border-slate-800 bg-slate-950/60 px-5 gap-6 text-sm font-medium">
              <button
                onClick={() => setActiveRoomTab('chat')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeRoomTab === 'chat' ? 'border-indigo-500 text-indigo-400 font-semibold' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Group Chat</span>
              </button>

              <button
                onClick={() => setActiveRoomTab('notes')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeRoomTab === 'notes' ? 'border-indigo-500 text-indigo-400 font-semibold' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Live Scratchpad</span>
              </button>

              <button
                onClick={() => setActiveRoomTab('resources')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeRoomTab === 'resources' ? 'border-indigo-500 text-indigo-400 font-semibold' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <LinkIcon className="w-4 h-4" />
                <span>Shared Resources ({activeGroup.resources.length})</span>
              </button>

              <button
                onClick={() => setActiveRoomTab('members')}
                className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeRoomTab === 'members' ? 'border-indigo-500 text-indigo-400 font-semibold' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Members ({activeGroup.members.length})</span>
              </button>
            </div>

            {/* Room Content */}
            <div className="p-6 flex-1 overflow-y-auto bg-slate-900/60">
              
              {/* CHAT TAB */}
              {activeRoomTab === 'chat' && (
                <div className="flex flex-col h-full max-h-[500px]">
                  <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                    {activeGroup.messages.length === 0 ? (
                      <p className="text-slate-500 text-sm text-center py-12">
                        No messages in this group yet. Say hi to your study partners!
                      </p>
                    ) : (
                      activeGroup.messages.map((msg) => (
                        <div key={msg.id} className="flex items-start gap-3">
                          <img src={msg.avatar} alt={msg.sender} className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5" />
                          <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-sm max-w-md">
                            <div className="flex items-center justify-between gap-3 mb-1">
                              <span className="font-semibold text-xs text-indigo-300">{msg.sender}</span>
                              <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                            </div>
                            <p className="text-slate-200 leading-relaxed">{msg.text}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Send Form */}
                  <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={`Message ${activeGroup.name}...`}
                      className="flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}

              {/* SCRATCHPAD TAB */}
              {activeRoomTab === 'notes' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400">Collaborative Markdown Scratchpad for live problem solving & meeting notes.</p>
                    <span className="text-xs text-indigo-400 font-mono">Auto-Saved</span>
                  </div>
                  <textarea
                    value={scratchpad}
                    onChange={(e) => setScratchpad(e.target.value)}
                    rows={12}
                    className="w-full p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}

              {/* RESOURCES TAB */}
              {activeRoomTab === 'resources' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">Shared Links & Documents</h4>
                  </div>
                  <div className="space-y-2">
                    {activeGroup.resources.length === 0 ? (
                      <p className="text-slate-500 text-sm text-center py-8">No shared links added yet.</p>
                    ) : (
                      activeGroup.resources.map((res) => (
                        <div key={res.id} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-indigo-400" />
                            <div>
                              <p className="text-sm font-semibold text-slate-100">{res.title}</p>
                              <p className="text-xs text-slate-500">Added by {res.addedBy}</p>
                            </div>
                          </div>
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-medium"
                          >
                            Open Link
                          </a>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* MEMBERS TAB */}
              {activeRoomTab === 'members' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeGroup.members.map((member) => (
                    <div key={member.id} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img src={member.avatar} alt={member.name} className="w-9 h-9 rounded-full object-cover" />
                          <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-slate-900 ${
                            member.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'
                          }`} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{member.name}</p>
                          <p className="text-xs text-slate-400 capitalize">{member.role} • {member.status}</p>
                        </div>
                      </div>
                      {member.role === 'leader' && (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                          Group Lead
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
