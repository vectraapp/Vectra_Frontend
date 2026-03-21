import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiFileText, FiUpload, FiActivity, FiTrendingUp, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { adminAPI } from '../../services/api';

const StatCard = ({ icon: Icon, label, value, color = 'primary', sub }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className={`text-3xl font-bold mt-1 text-${color === 'primary' ? 'primary' : color === 'accent' ? 'accent' : 'gray-800'}`}>{value ?? '—'}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color === 'accent' ? 'bg-accent/10' : 'bg-primary/10'}`}>
        <Icon size={22} className={color === 'accent' ? 'text-accent' : 'text-primary'} />
      </div>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([adminAPI.dashboard(), adminAPI.activityLogs({ limit: 10 })])
      .then(([dashRes, logsRes]) => {
        setData(dashRes.data?.data || dashRes.data);
        setLogs(logsRes.data?.data || []);
      })
      .catch(() => setError('Failed to load dashboard data'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Platform overview and activity</p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm animate-pulse h-32" />
            ))}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-red-600 text-sm">{error}</div>
        )}

        {data && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon={FiUsers} label="Total Users" value={data.totalUsers} color="primary" />
              <StatCard icon={FiFileText} label="Total Questions" value={data.totalQuestions} color="accent" />
              <StatCard icon={FiUpload} label="Pending Uploads" value={data.pendingUploads} color="primary" sub="Awaiting review" />
              <StatCard icon={FiCheckCircle} label="Pending Questions" value={data.pendingQuestions} color="accent" sub="Awaiting approval" />
            </div>

            {/* Quick links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Link to="/admin/users" className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <FiUsers size={18} className="text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Manage Users</p>
                    <p className="text-xs text-gray-400">Roles, suspend, search</p>
                  </div>
                </div>
              </Link>
              <Link to="/admin/questions" className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-accent/30 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                    <FiFileText size={18} className="text-accent group-hover:text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Review Questions</p>
                    <p className="text-xs text-gray-400">Approve or reject submissions</p>
                  </div>
                </div>
              </Link>
              <Link to="/admin/uploads" className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <FiUpload size={18} className="text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Review Uploads</p>
                    <p className="text-xs text-gray-400">Approve or reject uploads</p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Activity logs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                <FiActivity size={18} className="text-primary" />
                <h2 className="font-semibold text-gray-800">Recent Activity</h2>
              </div>
              {logs.length === 0 ? (
                <div className="p-8 text-center text-gray-400 text-sm">No activity logs yet</div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {logs.map((log, i) => (
                    <div key={i} className="px-6 py-3 flex items-start gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FiClock size={14} className="text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-700">{log.action || log.description || 'Activity'}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{log.userEmail || log.userId} · {log.createdAt ? new Date(log.createdAt).toLocaleString() : ''}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
