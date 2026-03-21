import { useState, useEffect } from 'react';
import {
  FiDownload, FiFileText, FiVideo, FiBook, FiTrash2,
  FiRefreshCw, FiFilter, FiHardDrive,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { downloadsAPI } from '../services/api';
import { toast } from 'react-toastify';

const FILTER_TABS = ['All', 'Questions', 'Lectures', 'Textbooks'];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function typeLabel(type) {
  if (type === 'question_pdf') return 'Question';
  if (type === 'lecture_pdf') return 'Lecture';
  if (type === 'textbook_pdf') return 'Textbook';
  return type;
}

function typeIcon(type) {
  if (type === 'question_pdf') return FiFileText;
  if (type === 'lecture_pdf') return FiVideo;
  if (type === 'textbook_pdf') return FiBook;
  return FiDownload;
}

function typeColor(type) {
  if (type === 'question_pdf') return 'bg-blue-50 text-blue-500';
  if (type === 'lecture_pdf') return 'bg-purple-50 text-purple-500';
  if (type === 'textbook_pdf') return 'bg-amber-50 text-amber-500';
  return 'bg-gray-50 text-gray-500';
}

function DownloadCard({ file, onRemove }) {
  const Icon = typeIcon(file.type);
  const colorClass = typeColor(file.type);

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-center">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm truncate">{file.title}</p>
        <p className="text-xs text-gray-500 mt-0.5">{file.subtitle}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs text-gray-400">{file.size_mb} MB</span>
          <span className="text-gray-200">·</span>
          <span className="text-xs text-gray-400">Downloaded {formatDate(file.downloaded_at)}</span>
          <span className="text-gray-200">·</span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            file.type === 'question_pdf' ? 'bg-blue-50 text-blue-500' :
            file.type === 'lecture_pdf' ? 'bg-purple-50 text-purple-500' :
            'bg-amber-50 text-amber-500'
          }`}>
            {typeLabel(file.type)}
          </span>
        </div>
      </div>
      <button
        onClick={() => onRemove(file.id)}
        className="flex-shrink-0 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        title="Remove download"
      >
        <FiTrash2 size={16} />
      </button>
    </div>
  );
}

export default function Downloads() {
  const [files, setFiles] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await downloadsAPI.getAll();
      const d = res.data.data;
      setFiles(d.files || []);
      setStats(d.stats || null);
    } catch (err) {
      setError('Failed to load downloads.');
      toast.error('Failed to load downloads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRemove = async (id) => {
    try {
      await downloadsAPI.remove(id);
      const removed = files.find(f => f.id === id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
      if (removed && stats) {
        setStats((prev) => ({
          ...prev,
          total_files: prev.total_files - 1,
          total_size_mb: Math.max(0, +(prev.total_size_mb - removed.size_mb).toFixed(1)),
        }));
      }
      toast.success('File removed from downloads');
    } catch {
      toast.error('Failed to remove file');
    }
  };

  const filtered = files.filter((f) => {
    if (activeFilter === 'Questions') return f.type === 'question_pdf';
    if (activeFilter === 'Lectures') return f.type === 'lecture_pdf';
    if (activeFilter === 'Textbooks') return f.type === 'textbook_pdf';
    return true;
  });

  const storagePct = stats
    ? Math.min(100, Math.round((stats.total_size_mb / stats.storage_limit_mb) * 100))
    : 0;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <FiDownload size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Downloads</h1>
            <p className="text-sm text-gray-500">Files saved for offline access</p>
          </div>
          <button
            onClick={load}
            className="ml-auto flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <FiRefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Stats bar */}
        {stats && !loading && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <FiHardDrive size={18} className="text-gray-400" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Storage Used</span>
                  <span className="text-sm text-gray-500">
                    {stats.total_size_mb} MB / {stats.storage_limit_mb} MB
                  </span>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      storagePct > 80 ? 'bg-red-400' : storagePct > 60 ? 'bg-amber-400' : 'bg-accent'
                    }`}
                    style={{ width: `${storagePct}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span><strong className="text-gray-800">{stats.total_files}</strong> files</span>
              <span><strong className="text-gray-800">{stats.total_size_mb} MB</strong> used</span>
              <span><strong className="text-gray-800">{stats.storage_limit_mb - stats.total_size_mb} MB</strong> free</span>
            </div>
          </div>
        )}

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          <FiFilter size={16} className="text-gray-400 self-center" />
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === tab
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3">
            <p className="text-gray-500">{error}</p>
            <button onClick={load} className="flex items-center gap-2 text-sm text-primary hover:underline">
              <FiRefreshCw size={14} /> Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <FiDownload size={28} className="text-gray-300" />
            </div>
            <p className="font-semibold text-gray-500">No downloads found</p>
            <p className="text-sm text-gray-400">
              {activeFilter === 'All'
                ? 'Downloaded files will appear here.'
                : `No ${activeFilter.toLowerCase()} downloaded yet.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((file) => (
              <DownloadCard key={file.id} file={file} onRemove={handleRemove} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
