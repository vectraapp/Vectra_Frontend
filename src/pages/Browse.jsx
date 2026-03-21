import { useState } from 'react';
import {
  FiChevronRight,
  FiChevronLeft,
  FiBook,
  FiSearch,
  FiAlertCircle,
  FiChevronDown,
  FiFileText,
  FiHome,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { dataAPI, questionsAPI } from '../services/api';

const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level', '600 Level'];

const Browse = () => {
  // Steps: 0=university, 1=faculty, 2=department, 3=level, 4=course, 5=questions
  const [step, setStep] = useState(0);
  const [breadcrumb, setBreadcrumb] = useState([]);

  const [universities, setUniversities] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [selected, setSelected] = useState({
    university: null,
    faculty: null,
    department: null,
    level: null,
    course: null,
  });

  const [loading, setLoading] = useState(false);
  const [fetchedStep, setFetchedStep] = useState(-1);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  // Fetch universities on first render when step becomes 0
  const ensureUniversities = async () => {
    if (fetchedStep >= 0) return;
    setLoading(true);
    try {
      const res = await dataAPI.universities();
      setUniversities(res.data.data || []);
      setFetchedStep(0);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load universities.');
    } finally {
      setLoading(false);
    }
  };

  // Run once on mount
  useState(() => {
    ensureUniversities();
  });

  // We use a proper useEffect-like pattern without useEffect since it's not imported.
  // Instead call fetch in handlers directly.

  const selectUniversity = async (uni) => {
    setLoading(true);
    try {
      const res = await dataAPI.faculties(uni.id);
      setFaculties(res.data.data || []);
      setSelected({ university: uni, faculty: null, department: null, level: null, course: null });
      setBreadcrumb([{ label: uni.name || uni.short_name }]);
      setStep(1);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load faculties.');
    } finally {
      setLoading(false);
    }
  };

  const selectFaculty = async (fac) => {
    setLoading(true);
    try {
      const res = await dataAPI.departments(fac.id);
      setDepartments(res.data.data || []);
      setSelected((s) => ({ ...s, faculty: fac, department: null, level: null, course: null }));
      setBreadcrumb((b) => [...b.slice(0, 1), { label: fac.name }]);
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load departments.');
    } finally {
      setLoading(false);
    }
  };

  const selectDepartment = (dept) => {
    setSelected((s) => ({ ...s, department: dept, level: null, course: null }));
    setBreadcrumb((b) => [...b.slice(0, 2), { label: dept.name }]);
    setStep(3);
  };

  const selectLevel = async (level) => {
    setLoading(true);
    try {
      const res = await dataAPI.courses(selected.department.id, level);
      setCourses(res.data.data || []);
      setSelected((s) => ({ ...s, level, course: null }));
      setBreadcrumb((b) => [...b.slice(0, 3), { label: level }]);
      setStep(4);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  };

  const selectCourse = async (course) => {
    setLoading(true);
    const code = course.code || course.course_code;
    try {
      const res = await questionsAPI.list({ courseCode: code });
      setQuestions(res.data.data || []);
      setSelected((s) => ({ ...s, course }));
      setBreadcrumb((b) => [...b.slice(0, 4), { label: code }]);
      setStep(5);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load questions.');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    if (step === 0) return;
    const prev = step - 1;
    setBreadcrumb((b) => b.slice(0, prev));
    setStep(prev);
    setExpandedQuestion(null);
  };

  const resetToStep = (targetStep) => {
    setBreadcrumb((b) => b.slice(0, targetStep));
    setStep(targetStep);
    setExpandedQuestion(null);
  };

  const STEP_LABELS = ['University', 'Faculty', 'Department', 'Level', 'Course', 'Questions'];

  const Loader = () => (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    </div>
  );

  const ListItem = ({ label, sublabel, onClick }) => (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-5 py-4 bg-white rounded-xl border border-gray-100 hover:border-accent/30 hover:shadow-sm transition-all text-left group"
    >
      <div>
        <p className="font-medium text-gray-800 group-hover:text-primary transition-colors">{label}</p>
        {sublabel && <p className="text-sm text-gray-500 mt-0.5">{sublabel}</p>}
      </div>
      <FiChevronRight className="text-gray-300 group-hover:text-accent transition-colors flex-shrink-0" size={18} />
    </button>
  );

  const getTypeColor = (type) => {
    if (!type) return 'bg-gray-100 text-gray-600';
    const t = type.toLowerCase();
    if (t === 'exam') return 'bg-red-100 text-red-600';
    if (t === 'test') return 'bg-amber-100 text-amber-700';
    return 'bg-blue-100 text-blue-600';
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        {/* Page title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-primary">Browse Questions</h1>
          <p className="text-gray-500 text-sm mt-1">
            Select your university, faculty, department, level, and course to find past questions.
          </p>
        </div>

        {/* Breadcrumb */}
        {breadcrumb.length > 0 && (
          <div className="flex items-center flex-wrap gap-1.5 mb-6 bg-white border border-gray-100 rounded-xl px-4 py-3">
            <button
              onClick={() => resetToStep(0)}
              className="text-gray-400 hover:text-primary transition-colors"
            >
              <FiHome size={14} />
            </button>
            {breadcrumb.map((crumb, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <FiChevronRight className="text-gray-300" size={13} />
                <button
                  onClick={() => resetToStep(idx + 1)}
                  className={`text-sm font-medium transition-colors ${
                    idx === breadcrumb.length - 1
                      ? 'text-primary cursor-default'
                      : 'text-gray-400 hover:text-primary'
                  }`}
                >
                  {crumb.label}
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Step progress bar */}
        <div className="flex items-center gap-2 mb-8">
          {STEP_LABELS.map((label, idx) => (
            <div key={label} className="flex items-center gap-2 flex-1 min-w-0">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    idx < step
                      ? 'bg-accent text-white'
                      : idx === step
                      ? 'bg-primary text-white ring-4 ring-primary/20'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {idx < step ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    idx + 1
                  )}
                </div>
                <span
                  className={`hidden lg:block text-xs mt-1 font-medium whitespace-nowrap ${
                    idx < step ? 'text-accent' : idx === step ? 'text-primary' : 'text-gray-400'
                  }`}
                >
                  {label}
                </span>
              </div>
              {idx < STEP_LABELS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 rounded-full transition-all ${
                    idx < step ? 'bg-accent' : 'bg-gray-100'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step header with back button */}
        {step > 0 && (
          <div className="flex items-center gap-3 mb-5">
            <button
              onClick={goBack}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors"
            >
              <FiChevronLeft size={16} />
              Back
            </button>
            <span className="text-gray-300">|</span>
            <h2 className="text-base font-semibold text-gray-700">
              {step === 1 && 'Select Faculty'}
              {step === 2 && 'Select Department'}
              {step === 3 && 'Select Level'}
              {step === 4 && 'Select Course'}
              {step === 5 && `Questions - ${selected.course?.code || selected.course?.course_code || ''}`}
            </h2>
          </div>
        )}

        {/* Step content */}
        <div className="space-y-3">
          {/* Step 0: Universities */}
          {step === 0 && (
            <>
              <h2 className="text-base font-semibold text-gray-700 mb-4">Select University</h2>
              {loading ? (
                <Loader />
              ) : universities.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                  <FiAlertCircle className="mx-auto text-gray-300 mb-3" size={36} />
                  <p className="text-gray-500 text-sm">No universities found.</p>
                </div>
              ) : (
                universities.map((uni) => (
                  <ListItem
                    key={uni.id}
                    label={uni.name}
                    sublabel={uni.short_name || uni.abbreviation}
                    onClick={() => selectUniversity(uni)}
                  />
                ))
              )}
            </>
          )}

          {/* Step 1: Faculties */}
          {step === 1 && (
            <>
              {loading ? (
                <Loader />
              ) : faculties.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                  <p className="text-gray-500 text-sm">No faculties found for this university.</p>
                </div>
              ) : (
                faculties.map((fac) => (
                  <ListItem
                    key={fac.id}
                    label={fac.name}
                    onClick={() => selectFaculty(fac)}
                  />
                ))
              )}
            </>
          )}

          {/* Step 2: Departments */}
          {step === 2 && (
            <>
              {loading ? (
                <Loader />
              ) : departments.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                  <p className="text-gray-500 text-sm">No departments found for this faculty.</p>
                </div>
              ) : (
                departments.map((dept) => (
                  <ListItem
                    key={dept.id}
                    label={dept.name}
                    onClick={() => selectDepartment(dept)}
                  />
                ))
              )}
            </>
          )}

          {/* Step 3: Level */}
          {step === 3 && (
            <>
              {loading ? (
                <Loader />
              ) : (
                LEVELS.map((level) => (
                  <ListItem
                    key={level}
                    label={level}
                    onClick={() => selectLevel(level)}
                  />
                ))
              )}
            </>
          )}

          {/* Step 4: Courses */}
          {step === 4 && (
            <>
              {loading ? (
                <Loader />
              ) : courses.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                  <FiBook className="mx-auto text-gray-300 mb-3" size={36} />
                  <p className="text-gray-500 text-sm">No courses found for this level.</p>
                </div>
              ) : (
                courses.map((course, idx) => {
                  const code = course.code || course.course_code || '';
                  const title = course.title || course.name || 'Untitled';
                  return (
                    <ListItem
                      key={code || idx}
                      label={code}
                      sublabel={title}
                      onClick={() => selectCourse(course)}
                    />
                  );
                })
              )}
            </>
          )}

          {/* Step 5: Questions */}
          {step === 5 && (
            <>
              {loading ? (
                <Loader />
              ) : questions.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FiFileText className="text-gray-300" size={28} />
                  </div>
                  <h3 className="font-semibold text-gray-700 mb-1">No questions found</h3>
                  <p className="text-gray-500 text-sm">
                    There are no past questions available for this course yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-500 mb-1">
                    {questions.length} {questions.length === 1 ? 'question' : 'questions'} found
                  </p>
                  {questions.map((q, idx) => {
                    const isExpanded = expandedQuestion === (q.id || idx);
                    return (
                      <div
                        key={q.id || idx}
                        className="bg-white border border-gray-100 rounded-xl overflow-hidden"
                      >
                        <button
                          onClick={() =>
                            setExpandedQuestion(isExpanded ? null : q.id || idx)
                          }
                          className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-semibold text-primary text-sm">
                                  {q.course_code || q.courseCode || selected.course?.code}
                                </span>
                                {q.session || q.academic_year ? (
                                  <span className="text-xs text-gray-500">
                                    {q.session || q.academic_year}
                                  </span>
                                ) : null}
                                {(q.type || q.question_type || q.questionType) && (
                                  <span
                                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${getTypeColor(
                                      q.type || q.question_type || q.questionType
                                    )}`}
                                  >
                                    {(q.type || q.question_type || q.questionType || '').toUpperCase()}
                                  </span>
                                )}
                                {q.semester && (
                                  <span className="text-xs text-gray-400">{q.semester}</span>
                                )}
                              </div>
                              {q.title && (
                                <p className="text-sm text-gray-600 mt-0.5 truncate">{q.title}</p>
                              )}
                            </div>
                          </div>
                          <FiChevronDown
                            size={16}
                            className={`text-gray-400 flex-shrink-0 ml-3 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isExpanded && (
                          <div className="border-t border-gray-100 px-5 py-4 bg-gray-50">
                            {q.content || q.question_text || q.text ? (
                              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {q.content || q.question_text || q.text}
                              </p>
                            ) : q.image_url || q.imageUrl ? (
                              <img
                                src={q.image_url || q.imageUrl}
                                alt="Question"
                                className="max-w-full rounded-lg"
                              />
                            ) : (
                              <p className="text-sm text-gray-500 italic">
                                No preview available for this question.
                              </p>
                            )}
                            {q.answer && (
                              <div className="mt-4 pt-4 border-t border-gray-200">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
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
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Browse;
