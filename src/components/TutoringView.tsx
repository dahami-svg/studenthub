import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Star, 
  CheckCircle2, 
  GraduationCap, 
  DollarSign, 
  Video, 
  Search, 
  Plus, 
  X, 
  Award, 
  BookOpen, 
  UserCheck,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { PeerTutor, TutoringBooking, CourseCode } from '../types';

interface TutoringViewProps {
  tutors: PeerTutor[];
  bookings: TutoringBooking[];
  selectedCourse: CourseCode | 'ALL';
  setSelectedCourse: (course: CourseCode | 'ALL') => void;
  onBookSession: (booking: Omit<TutoringBooking, 'id'>) => void;
  onCancelBooking: (bookingId: string) => void;
}

export const TutoringView: React.FC<TutoringViewProps> = ({
  tutors,
  bookings,
  selectedCourse,
  setSelectedCourse,
  onBookSession,
  onCancelBooking
}) => {
  const [activeTab, setActiveTab] = useState<'tutors' | 'my-bookings'>('tutors');
  const [filterFreeOnly, setFilterFreeOnly] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState<PeerTutor | null>(null);

  // Booking Modal form state
  const [bookingCourse, setBookingCourse] = useState<CourseCode>('CS101');
  const [bookingDate, setBookingDate] = useState('Tomorrow, Oct 24');
  const [bookingSlot, setBookingSlot] = useState('');
  const [bookingTopic, setBookingTopic] = useState('');

  const filteredTutors = tutors.filter((t) => {
    const matchesCourse = selectedCourse === 'ALL' || t.coursesTaught.includes(selectedCourse as CourseCode);
    const matchesFree = !filterFreeOnly || t.hourlyRate === 0;
    return matchesCourse && matchesFree;
  });

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTutor || !bookingSlot || !bookingTopic.trim()) return;

    onBookSession({
      tutorId: selectedTutor.id,
      tutorName: selectedTutor.name,
      tutorAvatar: selectedTutor.avatar,
      course: bookingCourse,
      date: bookingDate,
      timeSlot: bookingSlot,
      topic: bookingTopic,
      status: 'upcoming',
      meetingUrl: `https://meet.google.com/studyhub-${selectedTutor.id.slice(0, 6)}`
    });

    setSelectedTutor(null);
    setBookingTopic('');
    setActiveTab('my-bookings');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Banner */}
      <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 text-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Verified Peer Mentorship
            </span>
            <span className="text-xs text-slate-400">1-on-1 Academic Support</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
            Book 1-on-1 Peer Tutoring Sessions
          </h1>
          <p className="mt-1 text-slate-300 text-sm max-w-2xl">
            Connect with top-performing student tutors and TAs for 1-on-1 video coaching, assignment guidance, and exam review. Volunteer free options available!
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center shrink-0">
          <button
            onClick={() => setActiveTab('tutors')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'tutors'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Find Tutors
          </button>
          <button
            onClick={() => setActiveTab('my-bookings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'my-bookings'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>My Scheduled Sessions ({bookings.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'tutors' ? (
        <>
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-xs text-slate-300 font-medium hover:border-slate-700">
                <input
                  type="checkbox"
                  checked={filterFreeOnly}
                  onChange={(e) => setFilterFreeOnly(e.target.checked)}
                  className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
                />
                <span>Free Peer Tutors Only ($0/hr)</span>
              </label>
            </div>

            <p className="text-xs text-slate-400">
              Showing <span className="text-white font-semibold">{filteredTutors.length}</span> verified tutors
            </p>
          </div>

          {/* Tutor Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTutors.map((tutor) => (
              <div
                key={tutor.id}
                className="bg-slate-900/90 border border-slate-800/90 hover:border-indigo-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-indigo-500/5"
              >
                <div>
                  {/* Avatar & Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="relative shrink-0">
                      <img src={tutor.avatar} alt={tutor.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/30" />
                      {tutor.verifiedStudent && (
                        <div className="absolute -bottom-1 -right-1 bg-indigo-600 text-white p-0.5 rounded-full" title="Verified Student TA">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-white text-base truncate">{tutor.name}</h3>
                        <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{tutor.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 truncate">{tutor.major}</p>

                      {/* Pricing Tag */}
                      <div className="mt-2">
                        {tutor.hourlyRate === 0 ? (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            FREE Peer Mentorship ($0/hr)
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            ${tutor.hourlyRate}/hr
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-slate-300 text-xs line-clamp-3 leading-relaxed mb-4 bg-slate-950/40 p-3 rounded-xl border border-slate-800/50">
                    "{tutor.bio}"
                  </p>

                  {/* Courses Taught */}
                  <div className="mb-4">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Courses Offered:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {tutor.coursesTaught.map((c) => (
                        <span key={c} className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-slate-800 text-indigo-300">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {tutor.badges.map((b) => (
                      <span key={b} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/60">
                        ✨ {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    {tutor.reviewsCount} Student Reviews
                  </span>

                  <button
                    onClick={() => {
                      setSelectedTutor(tutor);
                      setBookingCourse(tutor.coursesTaught[0] || 'CS101');
                      setBookingSlot(tutor.availability[0] || 'Mon 3-5 PM');
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/20"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Session</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* MY BOOKED SESSIONS TAB */
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-4">Your Upcoming Tutoring Sessions</h2>

          {bookings.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/60 rounded-2xl border border-slate-800">
              <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-slate-300 font-semibold text-lg">No sessions scheduled yet</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mt-1">
                Find a peer tutor above and schedule a 1-on-1 review session for your upcoming midterms!
              </p>
              <button
                onClick={() => setActiveTab('tutors')}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-500 transition-colors"
              >
                Browse Tutors
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <img src={booking.tutorAvatar} alt={booking.tutorName} className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/30 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {booking.course}
                        </span>
                        <span className="text-xs text-emerald-400 font-semibold capitalize px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                          ● {booking.status}
                        </span>
                      </div>
                      <h3 className="font-bold text-white text-lg">{booking.topic}</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Tutor: <span className="text-slate-200 font-medium">{booking.tutorName}</span> • Date: <span className="text-slate-200 font-medium">{booking.date} ({booking.timeSlot})</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <a
                      href={booking.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-md shadow-emerald-600/20"
                    >
                      <Video className="w-4 h-4" />
                      <span>Join Video Room</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <button
                      onClick={() => onCancelBooking(booking.id)}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-950 hover:text-rose-300 text-slate-400 text-xs font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Booking Confirmation Modal */}
      {selectedTutor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <img src={selectedTutor.avatar} alt={selectedTutor.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40" />
                <div>
                  <h3 className="font-bold text-white text-base">Book Session with {selectedTutor.name}</h3>
                  <p className="text-xs text-slate-400">{selectedTutor.major}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTutor(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              
              {/* Select Course */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Select Course
                </label>
                <select
                  value={bookingCourse}
                  onChange={(e) => setBookingCourse(e.target.value as CourseCode)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {selectedTutor.coursesTaught.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Select Slot */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Available Time Slot
                </label>
                <select
                  value={bookingSlot}
                  onChange={(e) => setBookingSlot(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {selectedTutor.availability.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              {/* Topic / Questions */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Session Focus / Topic Questions
                </label>
                <textarea
                  required
                  rows={3}
                  value={bookingTopic}
                  onChange={(e) => setBookingTopic(e.target.value)}
                  placeholder="e.g., Dynamic Programming problem set 4, graph traversals, or midterm review..."
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  Total: <span className="text-white font-bold">{selectedTutor.hourlyRate === 0 ? 'FREE ($0)' : `$${selectedTutor.hourlyRate}`}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTutor(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-md shadow-indigo-600/30"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
