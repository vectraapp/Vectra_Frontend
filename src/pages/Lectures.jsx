import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiVideo,
  FiClock,
  FiBookOpen,
  FiSmartphone,
  FiAlertCircle,
  FiCheckCircle,
  FiLoader,
  FiCalendar,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { lecturesAPI } from '../services/api';
import { toast } from 'react-toastify';

function StatusBadge({ status }) {
  if (status === 'processed') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
        <FiCheckCircle size={11} />
        Processed
      </span>
    );
  }
  if (status === 'pending') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
        <FiLoader size={11} />
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
      <FiAlertCircle size={11} />
      Failed
    </span>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDuration(seconds) {
  if (!seconds) return null;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function LectureCard({ lecture, onClick }) {
  return (
    <button
      onClick={() => onClick(lecture.id)}
      className="text-left bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-accent/30 transition-all group focus:outline-none focus:ring-2 focus:ring-accent/40"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
          <FiVideo className="text-primary" size={20} />
        </div>
        <StatusBadge status={lecture.status} />
      </div>

      <h3 className="font-semibold text-gray-900 text-sm mb-1 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
        {lecture.title || 'Untitled Lecture'}
      </h3>

      {lecture.courseCode && (
        <span className="inline-block text-xs font-medium bg-accent/10 text-accent px-2.5 py-0.5 rounded-full mb-3">
          {lecture.courseCode}
        </span>
      )}

      <div className="flex items-center gap-3 mt-auto text-xs text-gray-400">
        {lecture.createdAt && (
          <span className="flex items-center gap-1">
            <FiCalendar size={11} />
            {formatDate(lecture.createdAt)}
          </span>
        )}
        {lecture.duration && (
          <span className="flex items-center gap-1">
            <FiClock size={11} />
            {formatDuration(lecture.duration)}
          </span>
        )}
      </div>
    </button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-5">
        <FiBookOpen className="text-gray-400" size={36} />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">No lectures yet</h3>
      <p className="text-gray-500 text-sm max-w-xs">
        You haven't recorded any lectures yet. Record lectures on the Vectra mobile app and they will appear here.
      </p>
    </div>
  );
}

export default function Lectures() {
  const navigate = useNavigate();
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLectures() {
      try {
        const res = await lecturesAPI.list();
        setLectures(res.data.data || []);
      } catch (err) {
        toast.error('Failed to load lectures');
      } finally {
        setLoading(false);
      }
    }
    fetchLectures();
  }, []);

  const handleCardClick = (id) => {
    navigate(`/lectures/${id}`);
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">

        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-primary mb-1">Lectures</h1>
          <p className="text-gray-500 text-sm">
            View and review your recorded lecture transcripts and AI summaries.
          </p>
        </div>

        {/* Mobile recording banner */}
        <div className="mb-6 flex items-center gap-3 bg-primary/5 border border-primary/15 rounded-2xl px-5 py-4">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
            <FiSmartphone className="text-white" size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">Record on Mobile</p>
            <p className="text-xs text-gray-500">
              Recording is only available on the Vectra mobile app. Your recordings sync here automatically.
            </p>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 space-y-3 animate-pulse">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 bg-gray-100 rounded-xl" />
                  <div className="w-20 h-5 bg-gray-100 rounded-full" />
                </div>
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
                <div className="h-3 bg-gray-100 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : lectures.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <p className="text-sm text-gray-400 mb-4">
              {lectures.length} lecture{lectures.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {lectures.map((lecture) => (
                <LectureCard key={lecture.id} lecture={lecture} onClick={handleCardClick} />
              ))}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
