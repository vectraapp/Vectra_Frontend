import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  FiChevronLeft,
  FiFileText,
  FiBookOpen,
  FiCpu,
  FiUsers,
  FiAlertCircle,
  FiChevronDown,
  FiExternalLink,
  FiBook,
  FiImage,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { questionsAPI, dataAPI, usersAPI } from '../services/api';

const TABS = [
  { id: 'questions', label: 'Past Questions', icon: FiFileText },
  { id: 'textbooks', label: 'Textbooks', icon: FiBookOpen },
  { id: 'study', label: 'Study', icon: FiCpu },
];

const getTypeColor = (type) => {
  if (!type) return 'bg-gray-100 text-gray-600';
  const t = String(type).toLowerCase();
  if (t === 'exam') return 'bg-red-100 text-red-700';
  if (t === 'test') return 'bg-amber-100 text-amber-700';
  return 'bg-blue-100 text-blue-700';
};

const CoursePage = () => {
  const { courseCode } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState('questions');
  const [questions, setQuestions] = useState([]);
  const [textbooks, setTextbooks] = useState([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [loadingTextbooks, setLoadingTextbooks] = useState(false);
  const [questionsError, setQuestionsError] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [departmentId, setDepartmentId] = useState(null);

  useEffect(() => {
    fetchQuestions();
    fetchDeptIdAndTextbooks();
  }, [courseCode]);

  const fetchQuestions = async () => {
    setLoadingQuestions(true);
    setQuestionsError(null);
    try {
      const res = await questionsAPI.list({ courseCode });
      setQuestions(res.data.data || []);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to load questions.';
      setQuestionsError(msg);
    } finally {
      setLoadingQuestions(false);
    }
  };

  const fetchDeptIdAndTextbooks = async () => {
    try {
      const profRes = await usersAPI.getProfile();
      const profile = profRes.data.data;
      const deptId = profile?.departmentId;
      if (deptId) {
        setDepartmentId(deptId);
        fetchTextbooks(deptId);
      }
    } catch (err) {
      // silently ignore - textbooks tab will show empty
    }
  };

  const fetchTextbooks = async (deptId) => {
    setLoadingTextbooks(true);
    try {
      const res = await dataAPI.textbooks(deptId);
      setTextbooks(res.data.data || []);
    } catch (err) {
      // silently ignore
    } finally {
      setLoadingTextbooks(false);
    }
  };

  const Loader = ({ text = 'Loading...' }) => (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-500 text-sm">{text}</p>
      </div>
    </div>
  );

  const QuestionsTab = () => {
    if (loadingQuestions) return <Loader text="Loading questions..." />;
    if (questionsError) {
      return (
        <div className="text-center py-16">
          <FiAlertCircle className="mx-auto text-red-400 mb-3" size={32} />
          <p className="text-gray-700 font-medium mb-1">Failed to load questions</p>
          <p className="text-gray-500 text-sm mb-4">{questionsError}</p>
          <button
            onClick={fetchQuestions}
            className="text-sm text-accent font-medium hover:underline"
          >
            Try again
          </button>
        </div>
      );
    }
    if (questions.length === 0) {
      return (
        <div className="text-center py-16">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FiFileText className="text-gray-300" size={28} />
          </div>
          <h3 className="font-semibold text-gray-700 mb-1">No questions yet</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">
            Past questions for {courseCode} have not been uploaded yet.
          </p>
        </div>
      );
    }
    return (
      <div className="space-y-3">
        <p className="text-sm text-gray-500 mb-2">
          {questions.length} {questions.length === 1 ? 'question' : 'questions'} found
        </p>
        {questions.map((q, idx) => {
          const isExpanded = expandedQuestion === (q.id || idx);
          const type = q.type || q.question_type || q.questionType || '';
          const session = q.session || q.academic_year || '';
          const semester = q.semester || '';
          return (
            <div
              key={q.id || idx}
              className="border border-gray-100 rounded-xl overflow-hidden bg-white"
            >
              <button
                onClick={() => setExpandedQuestion(isExpanded ? null : q.id || idx)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <span className="font-bold text-sm text-primary">{courseCode}</span>
                    {session && (
                      <span className="text-xs text-gray-500">{session}</span>
                    )}
                    {type && (
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${getTypeColor(type)}`}>
                        {type.toUpperCase()}
                      </span>
                    )}
                    {semester && (
                      <span className="text-xs text-gray-400">{semester}</span>
                    )}
                  </div>
                  {q.title && (
                    <p className="text-sm text-gray-600 truncate">{q.title}</p>
                  )}
                </div>
                <FiChevronDown
                  size={16}
                  className={`text-gray-400 flex-shrink-0 transition-transform ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isExpanded && (
                <div className="border-t border-gray-100 px-5 py-5 bg-gray-50">
                  {q.content || q.question_text || q.text ? (
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {q.content || q.question_text || q.text}
                    </p>
                  ) : q.image_url || q.imageUrl ? (
                    <div className="rounded-lg overflow-hidden border border-gray-200">
                      <img
                        src={q.image_url || q.imageUrl}
                        alt={`${courseCode} question`}
                        className="w-full object-contain max-h-96"
                      />
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">
                      No preview available for this question.
                    </p>
                  )}
                  {q.answer && (
                    <div className="mt-5 pt-4 border-t border-gray-200">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                        Answer
                      </p>
                      <p className="text-sm text-gray-700">{q.answer}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const TextbooksTab = () => {
    if (loadingTextbooks) return <Loader text="Loading textbooks..." />;
    if (textbooks.length === 0) {
      return (
        <div className="text-center py-16">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FiBookOpen className="text-gray-300" size={28} />
          </div>
          <h3 className="font-semibold text-gray-700 mb-1">No textbooks found</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">
            Textbooks for this department have not been added yet.
          </p>
        </div>
      );
    }
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {textbooks.map((book, idx) => (
          <div
            key={book.id || idx}
            className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Cover */}
            <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
              {book.image_url || book.imageUrl || book.cover_url ? (
                <img
                  src={book.image_url || book.imageUrl || book.cover_url}
                  alt={book.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div
                className="w-full h-full items-center justify-center"
                style={{ display: book.image_url || book.imageUrl || book.cover_url ? 'none' : 'flex' }}
              >
                <FiBook className="text-primary/30" size={36} />
              </div>
            </div>
            {/* Info */}
            <div className="p-3">
              <h4 className="text-sm font-semibold text-primary leading-tight line-clamp-2 mb-1">
                {book.title || 'Untitled'}
              </h4>
              {book.author && (
                <p className="text-xs text-gray-500 line-clamp-1">{book.author}</p>
              )}
              {(book.type || book.category) && (
                <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                  {book.type || book.category}
                </span>
              )}
              {(book.url || book.file_url || book.download_url) && (
                <a
                  href={book.url || book.file_url || book.download_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-1.5 text-xs text-accent font-medium hover:underline"
                >
                  <FiExternalLink size={12} />
                  View / Download
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const StudyTab = () => (
    <div className="space-y-4">
      <p className="text-gray-500 text-sm mb-2">
        Tools to help you study for {courseCode}.
      </p>

      {/* AI Chat card */}
      <Link
        to={`/ai-chat?topic=${encodeURIComponent(courseCode)}`}
        className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-accent/30 hover:shadow-sm transition-all group"
      >
        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
          <FiCpu className="text-accent" size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-primary text-sm">AI Study Assistant</p>
          <p className="text-gray-500 text-sm mt-0.5">
            Ask questions about {courseCode} and get instant answers.
          </p>
        </div>
        <FiChevronDown className="text-gray-300 -rotate-90 flex-shrink-0" size={16} />
      </Link>

      {/* Study groups card */}
      <Link
        to="/groups"
        className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-primary/30 hover:shadow-sm transition-all group"
      >
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
          <FiUsers className="text-primary" size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-primary text-sm">Study Groups</p>
          <p className="text-gray-500 text-sm mt-0.5">
            Join or create a study group for {courseCode}.
          </p>
        </div>
        <FiChevronDown className="text-gray-300 -rotate-90 flex-shrink-0" size={16} />
      </Link>

      {/* Browse questions shortcut */}
      <Link
        to="/browse"
        className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-gray-300 hover:shadow-sm transition-all group"
      >
        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
          <FiFileText className="text-gray-400" size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-700 text-sm">Browse More Questions</p>
          <p className="text-gray-500 text-sm mt-0.5">
            Explore questions from other departments and sessions.
          </p>
        </div>
        <FiChevronDown className="text-gray-300 -rotate-90 flex-shrink-0" size={16} />
      </Link>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors mb-6"
        >
          <FiChevronLeft size={16} />
          Back
        </button>

        {/* Course header */}
        <div className="bg-primary rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/4 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold mb-1">{courseCode}</h1>
                <p className="text-white/70 text-sm">Past questions, textbooks, and study tools</p>
              </div>
              <Link
                to={`/ai-chat?topic=${encodeURIComponent(courseCode)}`}
                className="flex-shrink-0 inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
              >
                <FiCpu size={15} />
                Ask AI
              </Link>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-gray-100">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'text-accent border-b-2 border-accent bg-accent/5'
                    : 'text-gray-500 hover:text-primary hover:bg-gray-50'
                }`}
              >
                <tab.icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6">
            {activeTab === 'questions' && <QuestionsTab />}
            {activeTab === 'textbooks' && <TextbooksTab />}
            {activeTab === 'study' && <StudyTab />}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CoursePage;
