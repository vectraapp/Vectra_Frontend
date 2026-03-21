import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  FiArrowLeft,
  FiShare2,
  FiFileText,
  FiCpu,
  FiFile,
  FiExternalLink,
  FiCheckCircle,
  FiLoader,
  FiAlertCircle,
  FiCalendar,
  FiBookOpen,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { lecturesAPI } from '../services/api';
import { toast } from 'react-toastify';

const TABS = [
  { key: 'transcript', label: 'Transcript', icon: FiFileText },
  { key: 'ai', label: 'AI Chat', icon: FiCpu },
  { key: 'pdf', label: 'PDF', icon: FiFile },
];

function StatusBadge({ status }) {
  if (status === 'processed') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
        <FiCheckCircle size={12} />
        Processed
      </span>
    );
  }
  if (status === 'pending') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
        <FiLoader size={12} />
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
      <FiAlertCircle size={12} />
      Failed
    </span>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function TranscriptTab({ transcription }) {
  if (!transcription) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
          <FiFileText className="text-gray-400" size={28} />
        </div>
        <p className="text-gray-500 text-sm">Transcription not available for this lecture.</p>
        <p className="text-gray-400 text-xs mt-1">
          Transcription is generated after audio is processed on the mobile app.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="prose prose-sm max-w-none">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">{transcription}</p>
      </div>
    </div>
  );
}

function AIChatTab({ lectureId, lectureTitle }) {
  const chatUrl = `/ai-chat?lectureId=${encodeURIComponent(lectureId)}&topic=${encodeURIComponent(lectureTitle || '')}`;
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-4">
        <FiCpu className="text-accent" size={28} />
      </div>
      <h3 className="font-semibold text-gray-800 mb-2">AI Study Assistant</h3>
      <p className="text-gray-500 text-sm max-w-xs mb-6">
        Ask questions about this lecture, get summaries, or quiz yourself with our AI assistant.
      </p>
      <Link
        to={chatUrl}
        className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-accent/90 transition-colors shadow-sm"
      >
        <FiCpu size={16} />
        Open AI Chat for this Lecture
      </Link>
    </div>
  );
}

function PDFTab({ pdfUrl }) {
  if (!pdfUrl) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
          <FiFile className="text-gray-400" size={28} />
        </div>
        <p className="text-gray-500 text-sm">PDF not generated yet.</p>
        <p className="text-gray-400 text-xs mt-1">
          A PDF is generated automatically when your lecture is fully processed.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
        <FiFile className="text-primary" size={28} />
      </div>
      <h3 className="font-semibold text-gray-800 mb-2">Lecture PDF Ready</h3>
      <p className="text-gray-500 text-sm mb-6">
        A formatted PDF of this lecture is available for download.
      </p>
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors shadow-sm"
      >
        <FiExternalLink size={16} />
        View PDF
      </a>
    </div>
  );
}

export default function LecturePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('transcript');

  useEffect(() => {
    async function fetchLecture() {
      try {
        const res = await lecturesAPI.get(id);
        setLecture(res.data.data);
      } catch (err) {
        toast.error('Failed to load lecture');
        navigate('/lectures');
      } finally {
        setLoading(false);
      }
    }
    fetchLecture();
  }, [id, navigate]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 lg:p-8 max-w-5xl mx-auto animate-pulse space-y-4">
          <div className="h-8 bg-gray-100 rounded w-1/3" />
          <div className="h-5 bg-gray-100 rounded w-1/4" />
          <div className="h-40 bg-gray-100 rounded-2xl" />
          <div className="h-64 bg-gray-100 rounded-2xl" />
        </div>
      </DashboardLayout>
    );
  }

  if (!lecture) return null;

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/lectures')}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors"
          >
            <FiArrowLeft size={16} />
            Back to Lectures
          </button>

          <Link
            to="/sharing"
            className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors border border-accent/30 px-4 py-2 rounded-xl hover:bg-accent/5"
          >
            <FiShare2 size={15} />
            Share
          </Link>
        </div>

        {/* Lecture header card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex flex-wrap items-start gap-3 mb-3">
            <h1 className="text-xl font-bold text-primary flex-1 min-w-0">
              {lecture.title || 'Untitled Lecture'}
            </h1>
            <StatusBadge status={lecture.status} />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            {lecture.courseCode && (
              <span className="flex items-center gap-1.5">
                <FiBookOpen size={14} className="text-accent" />
                <span className="font-medium text-accent">{lecture.courseCode}</span>
              </span>
            )}
            {lecture.createdAt && (
              <span className="flex items-center gap-1.5">
                <FiCalendar size={14} />
                {formatDate(lecture.createdAt)}
              </span>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-gray-100">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-medium transition-colors border-b-2 -mb-px flex-1 justify-center
                    ${isActive
                      ? 'border-accent text-accent'
                      : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-200'
                    }`}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div className="p-6 min-h-64">
            {activeTab === 'transcript' && (
              <TranscriptTab transcription={lecture.transcription} />
            )}
            {activeTab === 'ai' && (
              <AIChatTab lectureId={lecture.id} lectureTitle={lecture.title} />
            )}
            {activeTab === 'pdf' && (
              <PDFTab pdfUrl={lecture.pdfUrl} />
            )}
          </div>
        </div>

        {/* Images section */}
        {lecture.images && lecture.images.length > 0 && (
          <div className="mt-6 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
              Lecture Images
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {lecture.images.map((img, idx) => (
                <a
                  key={idx}
                  href={img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-video bg-gray-100 rounded-xl overflow-hidden hover:opacity-90 transition-opacity"
                >
                  <img
                    src={img}
                    alt={`Lecture image ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
