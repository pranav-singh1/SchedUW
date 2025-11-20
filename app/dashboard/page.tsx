"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ExtractedEvent {
  event_name: string;
  category: 'exam' | 'assignment' | 'project' | 'quiz';
  date: string;
  time?: string;
  is_all_day: boolean;
  raw_text: string;
  context: string;
  confidence: number;
}

interface ExtractionResult {
  success: boolean;
  semester: {
    semester_start: string;
    semester_name: string;
  };
  events: ExtractedEvent[];
}

export default function DashboardPage() {
  const [data, setData] = useState<ExtractionResult | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSMSModal, setShowSMSModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Load extracted events from localStorage
    const extractedDataStr = localStorage.getItem('extractedEvents');
    if (!extractedDataStr) {
      // No data found, redirect to upload
      router.push('/upload');
      return;
    }

    const extractedData: ExtractionResult = JSON.parse(extractedDataStr);
    setData(extractedData);
  }, [router]);

  const handleDownloadCalendar = async () => {
    if (!data || !data.events || data.events.length === 0) return;

    setIsDownloading(true);
    try {
      const response = await fetch('/api/generate-ics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          events: data.events,
          calendarName: `${data.semester.semester_name} Academic Calendar`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate calendar file');
      }

      // Download the .ics file
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${data.semester.semester_name.replace(' ', '_')}_Calendar.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download calendar. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-gray-600">Loading your calendar...</p>
        </div>
      </div>
    );
  }

  const categories: Array<'all' | 'exam' | 'assignment' | 'project' | 'quiz'> = ['all', 'exam', 'assignment', 'project', 'quiz'];
  
  const filteredEvents = selectedCategory === 'all' 
    ? data.events 
    : data.events.filter(e => e.category === selectedCategory);

  const sortedEvents = [...filteredEvents].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Calculate statistics
  const totalEvents = data.events.length;
  const examCount = data.events.filter(e => e.category === 'exam').length;
  const assignmentCount = data.events.filter(e => e.category === 'assignment').length;
  const projectCount = data.events.filter(e => e.category === 'project').length;

  // Detect conflicts (same date)
  const conflicts: { date: string; events: ExtractedEvent[] }[] = [];
  const dateMap = new Map<string, ExtractedEvent[]>();
  
  data.events.forEach(event => {
    const existing = dateMap.get(event.date) || [];
    existing.push(event);
    dateMap.set(event.date, existing);
  });

  dateMap.forEach((events, date) => {
    if (events.length > 1) {
      conflicts.push({ date, events });
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">Academic Command Center</h1>
            <div className="flex gap-4 items-center">
              <Link
                href="/upload"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                + Upload More
              </Link>
              <button
                onClick={() => setShowSMSModal(true)}
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-secondary"
              >
                📱 SMS Settings
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Success Banner */}
        <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-6 rounded-lg">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-green-900 mb-1">Syllabus Processed Successfully!</h3>
                <p className="text-green-800">
                  Extracted <span className="font-semibold">{totalEvents} events</span> from your {data.semester.semester_name} syllabus.
                </p>
              </div>
            </div>
            <button
              onClick={handleDownloadCalendar}
              disabled={isDownloading}
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors disabled:bg-gray-400 flex items-center gap-2"
            >
              {isDownloading ? '⏳ Generating...' : '📥 Download Calendar (.ics)'}
            </button>
          </div>
        </div>

        {/* Conflict Alert */}
        {conflicts.length > 0 && (
          <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h3 className="font-bold text-yellow-900 mb-2">Scheduling Conflicts Detected!</h3>
                {conflicts.map((conflict, idx) => (
                  <div key={idx} className="mb-2">
                    <p className="text-yellow-800">
                      <span className="font-semibold">{new Date(conflict.date).toLocaleDateString()}:</span>{' '}
                      {conflict.events.map(e => e.event_name).join(' & ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-4">
              <StatCard
                title="Total"
                value={totalEvents.toString()}
                subtitle="events"
                color="bg-primary"
              />
              <StatCard
                title="Exams"
                value={examCount.toString()}
                subtitle="scheduled"
                color="bg-red-500"
              />
              <StatCard
                title="Assignments"
                value={assignmentCount.toString()}
                subtitle="due"
                color="bg-blue-500"
              />
              <StatCard
                title="Projects"
                value={projectCount.toString()}
                subtitle="planned"
                color="bg-green-500"
              />
            </div>

            {/* Events List */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Extracted Events</h2>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                {sortedEvents.length > 0 ? (
                  sortedEvents.map((event, index) => (
                    <EventCard key={index} event={event} />
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No events in this category</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Semester Info */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Semester Info</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📚</span>
                  <div>
                    <p className="font-semibold text-gray-900">{data.semester.semester_name}</p>
                    <p className="text-xs text-gray-500">
                      Starts {new Date(data.semester.semester_start).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">By Category</h3>
              <div className="space-y-3">
                <CategoryBar 
                  label="Exams" 
                  count={examCount} 
                  total={totalEvents}
                  color="bg-red-500"
                  icon="🔴"
                />
                <CategoryBar 
                  label="Assignments" 
                  count={assignmentCount} 
                  total={totalEvents}
                  color="bg-blue-500"
                  icon="🔵"
                />
                <CategoryBar 
                  label="Projects" 
                  count={projectCount} 
                  total={totalEvents}
                  color="bg-green-500"
                  icon="🟢"
                />
                <CategoryBar 
                  label="Quizzes" 
                  count={data.events.filter(e => e.category === 'quiz').length} 
                  total={totalEvents}
                  color="bg-yellow-500"
                  icon="🟡"
                />
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-primary text-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4">Next Steps</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Download your .ics calendar file above</span>
                </div>
                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Import it to Google Calendar, Apple Calendar, or Outlook</span>
                </div>
                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Set up SMS reminders to never miss a deadline</span>
                </div>
                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Upload more syllabi to build your complete schedule</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SMS Modal */}
      {showSMSModal && <SMSModal onClose={() => setShowSMSModal(false)} />}
    </div>
  );
}

function StatCard({ title, value, subtitle, color }: { title: string; value: string; subtitle: string; color: string }) {
  return (
    <div className={`${color} text-white rounded-xl p-4`}>
      <p className="text-xs opacity-90">{title}</p>
      <p className="text-3xl font-bold my-1">{value}</p>
      <p className="text-xs opacity-90">{subtitle}</p>
    </div>
  );
}

function EventCard({ event }: { event: ExtractedEvent }) {
  const categoryColors = {
    exam: 'bg-red-500',
    assignment: 'bg-blue-500',
    project: 'bg-green-500',
    quiz: 'bg-yellow-500'
  };

  const categoryIcons = {
    exam: '🔴',
    assignment: '🔵',
    project: '🟢',
    quiz: '🟡'
  };

  const daysUntil = Math.ceil(
    (new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="text-2xl">{categoryIcons[event.category]}</div>
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-semibold text-gray-900">{event.event_name}</h4>
            <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">{event.category}</p>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full ${
            daysUntil < 0 ? 'bg-gray-100 text-gray-500' :
            daysUntil <= 2 ? 'bg-red-100 text-red-700' :
            daysUntil <= 7 ? 'bg-yellow-100 text-yellow-700' :
            'bg-green-100 text-green-700'
          }`}>
            {daysUntil < 0 ? 'Past' : `${daysUntil} days`}
          </span>
        </div>
        <div className="mt-2 text-sm">
          <p className="text-gray-600">
            📅 {new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
            {event.time && ` at ${event.time}`}
          </p>
          {event.context && (
            <p className="text-gray-500 text-xs mt-1 italic">{event.context}</p>
          )}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs text-gray-400">
            Confidence: {Math.round(event.confidence * 100)}%
          </span>
          {event.is_all_day && (
            <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded">All Day</span>
          )}
        </div>
      </div>
    </div>
  );
}

function CategoryBar({ label, count, total, color, icon }: { 
  label: string; 
  count: number; 
  total: number; 
  color: string;
  icon: string;
}) {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="flex items-center gap-2 text-gray-700">
          <span>{icon}</span>
          <span>{label}</span>
        </span>
        <span className="font-semibold text-gray-900">{count}</span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function SMSModal({ onClose }: { onClose: () => void }) {
  const [phone, setPhone] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // TODO: Integrate with Twilio API
    setSaved(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">SMS Reminders</h2>
            <p className="text-gray-600 text-sm">Get text alerts for upcoming deadlines</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ×
          </button>
        </div>

        {saved ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">✅</div>
            <p className="text-xl font-semibold text-green-600">Settings Saved!</p>
            <p className="text-gray-600 mt-2">You'll receive SMS reminders at {phone}</p>
            <p className="text-xs text-gray-500 mt-4">Note: SMS feature coming soon!</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="mb-6 space-y-3">
              <h3 className="font-semibold text-gray-900">Notification Timing</h3>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm text-gray-700">1 week before deadline</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm text-gray-700">3 days before deadline</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm text-gray-700">1 day before deadline</span>
              </label>
            </div>

            <button
              onClick={handleSave}
              disabled={!phone}
              className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-secondary disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Save Settings
            </button>
            <p className="text-xs text-gray-500 text-center mt-3">SMS integration coming soon</p>
          </>
        )}
      </div>
    </div>
  );
}
