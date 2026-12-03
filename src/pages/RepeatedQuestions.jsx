import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiInfo, FiFileText } from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';

function Bars({ rows, labelKey }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r[labelKey]} className="flex items-center gap-3 text-sm">
          <span className="w-32 truncate text-gray-700">{r[labelKey]}</span>
          <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${(r.count / max) * 100}%` }} />
          </div>
          <span className="w-8 text-right text-gray-600 tabular-nums">{r.count}</span>
        </div>
      ))}
    </div>
  );
}

// Shows which sessions and exam types have approved papers. Topic analysis needs the
// paper text, which is not extracted yet, so it is not shown.
export default function RepeatedQuestions() {
  const { courseCode } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/questions/repeated/${encodeURIComponent(courseCode)}`);
        if (!cancelled) setData(res.data.data);
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || 'Could not load paper coverage.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [courseCode]);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <FiArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Paper coverage</h1>
            {courseCode && <p className="text-sm text-gray-500 mt-0.5">{courseCode}</p>}
          </div>
        </div>

        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
          <FiInfo size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-700">
            Topic analysis (which questions repeat) is coming soon.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <p className="text-red-600 text-sm">{error}</p>
        ) : !data || data.total_questions === 0 ? (
          <div className="text-center py-16">
            <FiFileText size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No approved papers yet</h3>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-gray-700">
              {data.total_questions} approved paper{data.total_questions !== 1 ? 's' : ''} for {courseCode}
            </p>
            <section className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="font-semibold text-gray-900 mb-4">By session</h2>
              <Bars rows={data.by_session} labelKey="session" />
            </section>
            <section className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="font-semibold text-gray-900 mb-4">By exam type</h2>
              <Bars rows={data.by_type} labelKey="type" />
            </section>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
