import { useState, useEffect } from 'react';
import {
  FiBookmark, FiFileText, FiMic, FiTrash2, FiRefreshCw, FiFilter,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { bookmarksAPI } from '../services/api';
import { toast } from 'react-toastify';

const FILTER_TABS = ['All', 'Questions', 'Lectures'];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function BookmarkCard({ bookmark, onRemove }) {
  const isQuestion = bookmark.type === 'question';
  const Icon = isQuestion ? FiFileText : FiMic;

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        isQuestion ? 'bg-blue-50 text-blue-500' : 'bg-purple-50 text-purple-500'
      }`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm leading-snug truncate">{bookmark.title}</p>
        <p className="text-xs text-gray-500 mt-0.5">{bookmark.subtitle}</p>
        {bookmark.note && (
          <div className="mt-2 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
            <p className="text-xs text-amber-700 leading-snug">{bookmark.note}</p>
          </div>
        )}
        <p className="text-xs text-gray-400 mt-2">Saved {formatDate(bookmark.bookmarked_at)}</p>
      </div>
      <button
        onClick={() => onRemove(bookmark.id)}
        className="flex-shrink-0 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        title="Remove bookmark"
      >
        <FiTrash2 size={16} />
      </button>
    </div>
  );
}

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await bookmarksAPI.getAll();
      setBookmarks(res.data.data || []);
    } catch (err) {
      setError('Failed to load bookmarks.');
      toast.error('Failed to load bookmarks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRemove = async (id) => {
    try {
      await bookmarksAPI.remove(id);
      setBookmarks((prev) => prev.filter((b) => b.id !== id));
      toast.success('Bookmark removed');
    } catch {
      toast.error('Failed to remove bookmark');
    }
  };

  const filtered = bookmarks.filter((b) => {
    if (activeFilter === 'Questions') return b.type === 'question';
    if (activeFilter === 'Lectures') return b.type === 'lecture';
    return true;
  });

  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <FiBookmark size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bookmarks</h1>
            <p className="text-sm text-gray-500">Saved questions and lectures</p>
          </div>
          <button
            onClick={load}
            className="ml-auto flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <FiRefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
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
              {tab !== 'All' && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({bookmarks.filter(b => b.type === (tab === 'Questions' ? 'question' : 'lecture')).length})
                </span>
              )}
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
              <FiBookmark size={28} className="text-gray-300" />
            </div>
            <p className="font-semibold text-gray-500">No bookmarks found</p>
            <p className="text-sm text-gray-400">
              {activeFilter === 'All'
                ? 'Save questions and lectures to access them quickly here.'
                : `No ${activeFilter.toLowerCase()} bookmarked yet.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((bookmark) => (
              <BookmarkCard key={bookmark.id} bookmark={bookmark} onRemove={handleRemove} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
