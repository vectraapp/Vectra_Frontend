import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FiArrowLeft, FiTrendingUp, FiChevronDown, FiChevronUp,
  FiTag, FiRepeat, FiCalendar, FiInfo,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { DUMMY_REPEATED_QUESTIONS } from '../services/mockData';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export default function RepeatedQuestions() {
  const { courseCode } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      await delay(400);
      const data = DUMMY_REPEATED_QUESTIONS[courseCode] || [];
      setQuestions(data);
      setLoading(false);
    }
    load();
  }, [courseCode]);

  const maxAppearances = questions.length > 0
    ? Math.max(...questions.map((q) => q.appearances))
    : 1;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <FiArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Most Repeated Topics</h1>
            {courseCode && (
              <p className="text-sm text-gray-500 mt-0.5">{courseCode}</p>
            )}
          </div>
        </div>

        {/* Info banner */}
        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
          <FiInfo size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-700">
            Topics ranked by how frequently they appear across past exam sessions. Focus your revision on high-frequency topics.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : questions.length === 0 ? (
          <div className="text-center py-16">
            <FiTrendingUp size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Analysis Available</h3>
            <p className="text-gray-500 text-sm">
              We need more past questions to identify patterns for this course.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {questions.map((item, index) => {
              const isExpanded = expanded === item.id;
              const barPct = Math.round((item.appearances / maxAppearances) * 100);

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
                >
                  <button
                    className="w-full text-left p-5 hover:bg-gray-50 transition-colors"
                    onClick={() => setExpanded(isExpanded ? null : item.id)}
                  >
                    <div className="flex items-start gap-4">
                      {/* Rank */}
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-primary text-sm font-bold flex items-center justify-center mt-0.5">
                        {index + 1}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-base leading-snug">
                          {item.topic}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-blue-100 px-2.5 py-1 rounded-full">
                            <FiRepeat size={11} />
                            {item.appearances}x
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FiCalendar size={11} />
                            {item.years[0]}–{item.years[item.years.length - 1]}
                          </span>
                        </div>

                        {/* Frequency bar */}
                        <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent rounded-full transition-all duration-500"
                            style={{ width: `${barPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Expand toggle */}
                      <div className="flex-shrink-0 text-gray-400 mt-0.5">
                        {isExpanded ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
                      </div>
                    </div>
                  </button>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
                      {/* Sample question */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          Sample Question
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed italic">
                          "{item.sample}"
                        </p>
                      </div>

                      {/* Years */}
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-2">Years asked</p>
                        <div className="flex flex-wrap gap-2">
                          {item.years.map((yr) => (
                            <span
                              key={yr}
                              className="text-xs font-medium text-primary bg-blue-100 px-2.5 py-1 rounded-lg"
                            >
                              {yr}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Tags */}
                      {item.tags?.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-gray-500 mb-2">Topics</p>
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg"
                              >
                                <FiTag size={10} />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
