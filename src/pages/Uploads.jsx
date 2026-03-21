import { useState, useEffect } from 'react';
import {
  FiUpload, FiAlertCircle, FiLoader, FiCheckCircle,
  FiClock, FiXCircle, FiInfo, FiRefreshCw,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { uploadsAPI } from '../services/api';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' });

function StatusBadge({ status }) {
  const configs = {
    pending: {
      label: 'Pending',
      icon: FiClock,
      className: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
    },
    approved: {
      label: 'Approved',
      icon: FiCheckCircle,
      className: 'bg-accent/10 text-accent border border-accent/20',
    },
    rejected: {
      label: 'Rejected',
      icon: FiXCircle,
      className: 'bg-red-50 text-red-600 border border-red-200',
    },
  };
  const cfg = configs[status] || configs.pending;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ${cfg.className}`}>
      <Icon size={11} />
      {cfg.label}
    </span>
  );
}

function TypeBadge({ type }) {
  const isQuestion = (type || '').toLowerCase().includes('question');
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ${
        isQuestion ? 'bg-primary/10 text-primary' : 'bg-purple-100 text-purple-700'
      }`}
    >
      {isQuestion ? 'Question' : 'Textbook'}
    </span>
  );
}

export default function Uploads() {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUploads = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await uploadsAPI.getMyUploads();
      setUploads(res.data.data || []);
    } catch {
      setError('Failed to load your uploads. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUploads();
  }, []);

  const pending = uploads.filter((u) => u.status === 'pending').length;
  const approved = uploads.filter((u) => u.status === 'approved').length;
  const rejected = uploads.filter((u) => u.status === 'rejected').length;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-primary">My Uploads</h1>
            <p className="text-sm text-gray-500 mt-0.5">Track your submitted past questions and textbooks</p>
          </div>
          <button
            onClick={fetchUploads}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <FiRefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-primary/5 border border-primary/15 rounded-xl px-4 py-3 flex items-start gap-3 mb-6">
          <FiInfo size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <p className="text-sm text-primary/80">
            Upload past questions and textbooks via the{' '}
            <span className="font-semibold">Vectra mobile app</span>. Submissions are reviewed before going live.
          </p>
        </div>

        {/* Stats (only when data loaded) */}
        {!loading && !error && uploads.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Pending', value: pending, color: 'text-yellow-600', bg: 'bg-yellow-50' },
              { label: 'Approved', value: approved, color: 'text-accent', bg: 'bg-accent/10' },
              { label: 'Rejected', value: rejected, color: 'text-red-600', bg: 'bg-red-50' },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.bg} rounded-xl px-4 py-3 text-center`}>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="py-16 flex items-center justify-center">
              <FiLoader size={26} className="animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="p-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-start gap-3">
                <FiAlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm font-semibold text-red-700">{error}</p>
                  <button onClick={fetchUploads} className="mt-2 text-sm text-red-600 underline underline-offset-2">
                    Try again
                  </button>
                </div>
              </div>
            </div>
          ) : uploads.length === 0 ? (
            <div className="py-16 text-center px-6">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiUpload size={26} className="text-gray-400" />
              </div>
              <h3 className="text-base font-bold text-gray-600 mb-1">No uploads yet</h3>
              <p className="text-sm text-gray-400 max-w-sm mx-auto">
                Your submitted past questions and textbooks will appear here once you upload them via the mobile app.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {uploads.map((upload) => (
                <div key={upload.id} className="px-5 py-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <TypeBadge type={upload.type} />
                        <StatusBadge status={upload.status} />
                        {upload.courseCode && (
                          <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {upload.courseCode}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-primary truncate">
                        {upload.title || 'Untitled Upload'}
                      </h3>
                      {upload.status === 'rejected' && upload.rejectionReason && (
                        <div className="mt-2 flex items-start gap-1.5 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                          <FiAlertCircle size={12} className="text-red-500 mt-0.5 flex-shrink-0" />
                          <p className="text-xs text-red-600">
                            <span className="font-semibold">Reason: </span>
                            {upload.rejectionReason}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-400 flex-shrink-0 pt-0.5">
                      {formatDate(upload.createdAt)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
