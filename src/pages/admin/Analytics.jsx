import { useState, useEffect } from 'react';
import {
  FiBarChart2, FiUsers, FiActivity, FiFileText, FiVideo,
  FiTrendingUp, FiAward, FiRefreshCw,
} from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { adminAPI } from '../../services/api';
import { toast } from 'react-toastify';

function StatCard({ icon: Icon, label, value, color = 'text-primary' }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gray-50 ${color}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value?.toLocaleString()}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function BarChart({ data, maxHeight = 120, colorClass = 'bg-primary', labelKey = 'label', valueKey = 'value' }) {
  const max = Math.max(...data.map(d => d[valueKey]), 1);
  return (
    <div className="flex items-end gap-2 h-36">
      {data.map((d, i) => {
        const h = Math.max(4, Math.round((d[valueKey] / max) * maxHeight));
        return (
          <div key={i} className="flex flex-col items-center flex-1 gap-1">
            <span className="text-xs text-gray-500 font-medium">{d[valueKey]}</span>
            <div
              className={`w-full rounded-t-md ${colorClass} transition-all`}
              style={{ height: `${h}px` }}
            />
            <span className="text-xs text-gray-400 text-center leading-tight">{d[labelKey]}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminAPI.analytics();
      setData(res.data.data);
    } catch (err) {
      setError('Failed to load analytics data.');
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-64 gap-3">
          <p className="text-gray-500">{error || 'No data available'}</p>
          <button onClick={load} className="flex items-center gap-2 text-sm text-primary hover:underline">
            <FiRefreshCw size={14} /> Retry
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const { overview, dau_trend, mau_trend, feature_usage, top_courses, retention } = data;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <FiBarChart2 size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Platform Analytics</h1>
            <p className="text-sm text-gray-500">Overview of platform usage and growth</p>
          </div>
          <button
            onClick={load}
            className="ml-auto flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <FiRefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Overview stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={FiUsers} label="Total Users" value={overview.total_users} color="text-primary" />
          <StatCard icon={FiActivity} label="Active Today" value={overview.active_today} color="text-accent" />
          <StatCard icon={FiFileText} label="Total Questions" value={overview.total_questions} color="text-blue-500" />
          <StatCard icon={FiVideo} label="Total Lectures" value={overview.total_lectures} color="text-purple-500" />
        </div>

        {/* Additional stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={FiUsers} label="Active This Week" value={overview.active_this_week} color="text-orange-500" />
          <StatCard icon={FiTrendingUp} label="Total Uploads" value={overview.total_uploads} color="text-pink-500" />
          <StatCard icon={FiActivity} label="Avg Session (min)" value={overview.avg_session_minutes} color="text-teal-500" />
          <StatCard icon={FiFileText} label="Questions Viewed Today" value={overview.questions_viewed_today} color="text-indigo-500" />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* DAU This Week */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Daily Active Users — This Week</h2>
            <BarChart data={dau_trend} colorClass="bg-primary" maxHeight={120} />
          </div>

          {/* Monthly Growth */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Monthly Active Users — Growth</h2>
            <BarChart data={mau_trend} colorClass="bg-blue-500" maxHeight={120} />
          </div>
        </div>

        {/* Feature Usage */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-800 mb-5">Feature Usage</h2>
          <div className="space-y-4">
            {feature_usage.map((f) => (
              <div key={f.feature}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{f.feature}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{f.count.toLocaleString()} uses</span>
                    <span className="text-sm font-semibold text-gray-800 w-10 text-right">{f.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all"
                    style={{ width: `${f.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Courses & Retention */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Courses */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Top Courses</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">Code</th>
                    <th className="text-left py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">Course</th>
                    <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">Views</th>
                    <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">Questions</th>
                  </tr>
                </thead>
                <tbody>
                  {top_courses.map((c, i) => (
                    <tr key={c.code} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                      <td className="py-2.5 pr-2 font-mono text-xs font-semibold text-primary">{c.code}</td>
                      <td className="py-2.5 pr-2 text-gray-700 truncate max-w-[130px]">{c.name}</td>
                      <td className="py-2.5 text-right text-gray-800 font-medium">{c.views.toLocaleString()}</td>
                      <td className="py-2.5 text-right text-gray-800 font-medium">{c.questions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Retention */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-4">
              <FiAward size={16} className="inline mr-2 text-accent" />
              Retention Rates
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Day 1', value: retention.day1 },
                { label: 'Day 7', value: retention.day7 },
                { label: 'Day 14', value: retention.day14 },
                { label: 'Day 30', value: retention.day30 },
              ].map((r) => (
                <div key={r.label} className="bg-gray-50 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-primary">{r.value}%</p>
                  <p className="text-sm text-gray-500 mt-1">{r.label} Retention</p>
                  <div className="mt-2 w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${r.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* University breakdown */}
        {data.top_universities && (
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-5">Users by University</h2>
            <div className="space-y-3">
              {data.top_universities.map((u) => (
                <div key={u.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{u.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400">{u.users.toLocaleString()} users</span>
                      <span className="text-sm font-semibold text-gray-800 w-10 text-right">{u.pct}%</span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${u.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
