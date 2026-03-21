import { useState, useEffect } from 'react';
import {
  FiZap, FiStar, FiAward, FiBookOpen, FiUsers, FiMic,
  FiHelpCircle, FiMoon, FiTrendingUp, FiRefreshCw, FiCheck,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { streaksAPI } from '../services/api';
import { toast } from 'react-toastify';

const INTENSITY_COLORS = ['#f3f4f6', '#bbf7d0', '#4ade80', '#16a34a'];

const BADGE_ICONS = {
  award: FiAward,
  zap: FiZap,
  moon: FiMoon,
  'book-open': FiBookOpen,
  users: FiUsers,
  star: FiStar,
  'help-circle': FiHelpCircle,
  mic: FiMic,
};

function BadgeCard({ badge }) {
  const Icon = BADGE_ICONS[badge.icon] || FiAward;
  return (
    <div
      className={`rounded-xl p-4 border-2 flex flex-col items-center text-center gap-2 transition-all ${
        badge.earned
          ? 'border-accent bg-accent/5'
          : 'border-gray-200 bg-gray-50 opacity-60'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center ${
          badge.earned ? 'bg-accent text-white' : 'bg-gray-200 text-gray-400'
        }`}
      >
        <Icon size={22} />
      </div>
      <p className={`text-sm font-semibold ${badge.earned ? 'text-gray-800' : 'text-gray-400'}`}>
        {badge.name}
      </p>
      <p className="text-xs text-gray-400 leading-tight">{badge.description}</p>
      {badge.earned && badge.earned_at && (
        <span className="text-xs text-accent font-medium">
          {new Date(badge.earned_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
      )}
    </div>
  );
}

export default function StudyStreaks() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await streaksAPI.get();
      setData(res.data.data);
    } catch (err) {
      setError('Failed to load streak data.');
      toast.error('Failed to load streak data');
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

  const weeklyPct = Math.round((data.this_week_days / 7) * 100);
  const xpPct = Math.round(
    (data.xp_points / (data.xp_points + data.xp_to_next_level)) * 100
  );

  // Build heatmap rows (5 rows x 7 cols)
  const rows = [];
  for (let r = 0; r < 5; r++) {
    rows.push(data.heatmap.slice(r * 7, r * 7 + 7));
  }

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <FiZap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Study Streaks</h1>
            <p className="text-sm text-gray-500">Track your consistency and earn badges</p>
          </div>
          <button
            onClick={load}
            className="ml-auto flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <FiRefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Hero card */}
        <div className="bg-primary rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full translate-x-16 -translate-y-16" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full -translate-x-12 translate-y-12" />
          </div>
          <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="text-center sm:text-left">
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <FiZap size={36} className="text-yellow-300" />
                <span className="text-7xl font-black">{data.current_streak}</span>
              </div>
              <p className="text-xl font-semibold text-white/90 mt-1">Day Streak</p>
              <p className="text-sm text-white/60 mt-1">Keep going — you're on a roll!</p>
            </div>
            <div className="sm:ml-auto flex flex-col items-center sm:items-end gap-2">
              <div className="bg-white/10 rounded-xl px-5 py-3 text-center">
                <p className="text-3xl font-bold">{data.xp_points.toLocaleString()}</p>
                <p className="text-xs text-white/70">XP Points</p>
              </div>
              <div className="bg-white/10 rounded-xl px-5 py-2 text-center">
                <p className="text-sm font-semibold">Level {data.level} — {data.level_name}</p>
                <p className="text-xs text-white/60">{data.xp_to_next_level} XP to {data.next_level_name}</p>
              </div>
              <div className="w-full mt-1">
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-300 rounded-full"
                    style={{ width: `${xpPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Current Streak', value: `${data.current_streak} days`, icon: FiZap, color: 'text-orange-500' },
            { label: 'Longest Streak', value: `${data.longest_streak} days`, icon: FiTrendingUp, color: 'text-purple-500' },
            { label: 'Total Study Days', value: `${data.total_study_days} days`, icon: FiStar, color: 'text-accent' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center ${s.color}`}>
                <s.icon size={20} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly progress */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-gray-800">This Week</h2>
            <span className="text-sm font-semibold text-primary">
              {data.this_week_days} / 7 days
            </span>
          </div>
          <div className="flex gap-2 mb-3">
            {Array.from({ length: 7 }, (_, i) => (
              <div
                key={i}
                className={`flex-1 h-8 rounded-md flex items-center justify-center ${
                  i < data.this_week_days ? 'bg-accent' : 'bg-gray-100'
                }`}
              >
                {i < data.this_week_days && <FiCheck size={14} className="text-white" />}
              </div>
            ))}
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-accent rounded-full" style={{ width: `${weeklyPct}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Goal: {data.weekly_goal} days — {data.weekly_goal - data.this_week_days > 0
              ? `${data.weekly_goal - data.this_week_days} more to go`
              : 'Goal reached!'}
          </p>
        </div>

        {/* Heatmap */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-800 mb-4">35-Day Activity Heatmap</h2>
          <div className="space-y-1.5">
            {rows.map((row, ri) => (
              <div key={ri} className="flex gap-1.5">
                {row.map((cell) => (
                  <div
                    key={cell.day}
                    title={`${cell.date} — intensity ${cell.intensity}`}
                    className="flex-1 h-8 rounded-md cursor-default"
                    style={{ backgroundColor: INTENSITY_COLORS[cell.intensity] }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-xs text-gray-400">Less</span>
            {INTENSITY_COLORS.map((c, i) => (
              <div key={i} className="w-4 h-4 rounded" style={{ backgroundColor: c }} />
            ))}
            <span className="text-xs text-gray-400">More</span>
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            Badges ({data.badges.filter(b => b.earned).length}/{data.badges.length} earned)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {data.badges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Leaderboard</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 pr-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Rank</th>
                  <th className="text-left py-2 pr-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Name</th>
                  <th className="text-left py-2 pr-3 text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">Department</th>
                  <th className="text-right py-2 pr-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Streak</th>
                  <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">XP</th>
                </tr>
              </thead>
              <tbody>
                {data.leaderboard.map((entry) => (
                  <tr
                    key={entry.rank}
                    className={`border-b border-gray-50 ${entry.is_you ? 'bg-blue-50' : ''}`}
                  >
                    <td className="py-2.5 pr-3">
                      <span className={`text-sm font-bold ${
                        entry.rank === 1 ? 'text-yellow-500' :
                        entry.rank === 2 ? 'text-gray-400' :
                        entry.rank === 3 ? 'text-amber-600' : 'text-gray-400'
                      }`}>
                        #{entry.rank}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className={`font-medium ${entry.is_you ? 'text-primary font-bold' : 'text-gray-800'}`}>
                        {entry.name}
                        {entry.is_you && (
                          <span className="ml-2 text-xs text-primary bg-blue-100 px-1.5 py-0.5 rounded-full">You</span>
                        )}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-gray-500 hidden sm:table-cell">{entry.department}</td>
                    <td className="py-2.5 pr-3 text-right">
                      <span className="flex items-center justify-end gap-1 font-medium text-orange-500">
                        <FiZap size={12} />
                        {entry.streak}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-semibold text-gray-700">{entry.xp.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
