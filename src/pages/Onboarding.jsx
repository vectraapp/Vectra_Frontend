import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiChevronRight,
  FiChevronLeft,
  FiCheck,
  FiAlertCircle,
  FiSearch,
  FiLoader,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { dataAPI, usersAPI } from '../services/api';

/* ─── Constants ──────────────────────────────────────────────────── */
const TOTAL_STEPS = 4;

const OAU_LEVELS = ['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Part 5'];
const DEFAULT_LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level'];

/* ─── Helpers ────────────────────────────────────────────────────── */
const extractList = (res) => {
  const raw = res?.data?.data;
  if (Array.isArray(raw)) return raw;
  return [];
};

/* ─── Spinner ────────────────────────────────────────────────────── */
const Spinner = ({ size = 24 }) => (
  <svg
    className="animate-spin text-primary"
    style={{ width: size, height: size }}
    viewBox="0 0 24 24"
    fill="none"
  >
    <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);

/* ─── Step progress indicator ────────────────────────────────────── */
const StepIndicator = ({ currentStep }) => {
  const labels = ['University', 'Faculty', 'Department', 'Level'];
  return (
    <div className="flex items-center justify-center gap-0">
      {labels.map((label, idx) => {
        const step = idx + 1;
        const done = step < currentStep;
        const active = step === currentStep;
        return (
          <div key={step} className="flex items-center">
            {/* Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  done
                    ? 'bg-accent text-white'
                    : active
                    ? 'bg-white text-primary shadow-md ring-2 ring-primary/30'
                    : 'bg-white/20 text-white/60'
                }`}
              >
                {done ? <FiCheck size={16} /> : step}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium transition-all ${
                  active ? 'text-white' : done ? 'text-white/80' : 'text-white/40'
                }`}
              >
                {label}
              </span>
            </div>

            {/* Connector line */}
            {idx < labels.length - 1 && (
              <div
                className={`w-10 md:w-16 h-0.5 mx-1 mb-5 rounded-full transition-all ${
                  step < currentStep ? 'bg-accent' : 'bg-white/20'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ─── Searchable list ────────────────────────────────────────────── */
const SearchableList = ({ items, selected, onSelect, getLabel, getId, placeholder }) => {
  const [query, setQuery] = useState('');
  const filtered = items.filter((item) =>
    getLabel(item).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-3">
      {/* Search box */}
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder || 'Search...'}
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>

      {/* List */}
      <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-6">No results found.</p>
        ) : (
          filtered.map((item) => {
            const id = getId(item);
            const isSelected = selected && getId(selected) === id;
            return (
              <button
                key={id}
                onClick={() => onSelect(item)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white border-gray-100 text-gray-700 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                {getLabel(item)}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

/* ─── University grid ────────────────────────────────────────────── */
const UniversityGrid = ({ universities, selected, onSelect }) => {
  const [query, setQuery] = useState('');
  const filtered = universities.filter(
    (u) =>
      u.name?.toLowerCase().includes(query.toLowerCase()) ||
      u.abbreviation?.toLowerCase().includes(query.toLowerCase()) ||
      u.shortName?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search universities..."
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>

      <div className="max-h-64 overflow-y-auto grid grid-cols-2 gap-2 pr-1">
        {filtered.length === 0 ? (
          <p className="col-span-2 text-center text-sm text-gray-400 py-6">No universities found.</p>
        ) : (
          filtered.map((uni) => {
            const id = uni.id || uni._id;
            const abbr = uni.abbreviation || uni.shortName || '';
            const isSelected = selected && (selected.id || selected._id) === id;
            return (
              <button
                key={id}
                onClick={() => onSelect(uni)}
                className={`text-left p-3 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white border-gray-100 text-gray-700 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                {abbr && (
                  <span
                    className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-1.5 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'
                    }`}
                  >
                    {abbr}
                  </span>
                )}
                <p className="text-xs font-medium leading-snug line-clamp-2">{uni.name}</p>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

/* ─── Level selector ─────────────────────────────────────────────── */
const LevelSelector = ({ levels, selected, onSelect }) => (
  <div className="grid grid-cols-1 gap-2.5">
    {levels.map((level) => (
      <button
        key={level}
        onClick={() => onSelect(level)}
        className={`w-full px-5 py-3.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-between ${
          selected === level
            ? 'bg-primary text-white border-primary shadow-sm'
            : 'bg-white border-gray-100 text-gray-700 hover:bg-gray-50 hover:border-gray-200'
        }`}
      >
        <span>{level}</span>
        {selected === level && <FiCheck size={16} />}
      </button>
    ))}
  </div>
);

/* ══════════════════════════════════════════════════════════════════ */
/*  Onboarding Page                                                    */
/* ══════════════════════════════════════════════════════════════════ */
const Onboarding = () => {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [step, setStep] = useState(1);

  // Selections
  const [university, setUniversity] = useState(null);
  const [faculty, setFaculty] = useState(null);
  const [department, setDepartment] = useState(null);
  const [level, setLevel] = useState('');

  // Data lists
  const [universities, setUniversities] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [departments, setDepartments] = useState([]);

  // UI state
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [saving, setSaving] = useState(false);

  /* Fetch universities on mount */
  useEffect(() => {
    setLoadingData(true);
    setDataError('');
    dataAPI
      .universities()
      .then((res) => setUniversities(extractList(res)))
      .catch(() => setDataError('Failed to load universities. Please refresh.'))
      .finally(() => setLoadingData(false));
  }, []);

  /* Fetch faculties when university changes */
  useEffect(() => {
    if (!university) return;
    const uniId = university.id || university._id;
    setLoadingData(true);
    setDataError('');
    setFaculties([]);
    setFaculty(null);
    setDepartments([]);
    setDepartment(null);
    dataAPI
      .faculties(uniId)
      .then((res) => setFaculties(extractList(res)))
      .catch(() => setDataError('Failed to load faculties. Please try again.'))
      .finally(() => setLoadingData(false));
  }, [university]);

  /* Fetch departments when faculty changes */
  useEffect(() => {
    if (!faculty) return;
    const facId = faculty.id || faculty._id;
    setLoadingData(true);
    setDataError('');
    setDepartments([]);
    setDepartment(null);
    dataAPI
      .departments(facId)
      .then((res) => setDepartments(extractList(res)))
      .catch(() => setDataError('Failed to load departments. Please try again.'))
      .finally(() => setLoadingData(false));
  }, [faculty]);

  /* Can advance? */
  const canNext = useCallback(() => {
    if (step === 1) return !!university;
    if (step === 2) return !!faculty;
    if (step === 3) return !!department;
    if (step === 4) return !!level;
    return false;
  }, [step, university, faculty, department, level]);

  const handleNext = () => {
    if (canNext()) setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  /* Determine levels for step 4 */
  const uniId = university?.id || university?._id || '';
  const levels = uniId === 'oau' ? OAU_LEVELS : DEFAULT_LEVELS;

  /* Save profile */
  const handleComplete = async () => {
    if (!level) return;
    setSaving(true);
    try {
      await usersAPI.updateProfile({
        universityId: university?.id || university?._id,
        facultyId: faculty?.id || faculty?._id,
        departmentId: department?.id || department?._id,
        level,
        onboardingCompleted: true,
      });
      await refreshUser();
      toast.success('Profile setup complete!');
      navigate('/my-courses', { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  /* Step meta */
  const stepMeta = {
    1: { title: 'Select Your University', subtitle: 'Choose the institution you attend' },
    2: { title: 'Select Your Faculty', subtitle: `Faculty at ${university?.name || ''}` },
    3: { title: 'Select Your Department', subtitle: `Department in ${faculty?.name || ''}` },
    4: { title: 'Select Your Level', subtitle: 'What year are you currently in?' },
  };

  const { title, subtitle } = stepMeta[step];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top header with primary background */}
      <div className="bg-primary px-4 pt-10 pb-20 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="text-white text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">
            Account Setup
          </h2>
          <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">
            Tell us about yourself
          </h1>
          <StepIndicator currentStep={step} />
        </div>
      </div>

      {/* Card that overlaps the header */}
      <div className="flex-1 flex flex-col items-center px-4 -mt-10 pb-10">
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Card header */}
          <div className="p-6 border-b border-gray-100">
            <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1">
              Step {step} of {TOTAL_STEPS}
            </p>
            <h3 className="text-lg font-bold text-primary">{title}</h3>
            <p className="text-sm text-gray-500 mt-0.5 truncate">{subtitle}</p>
          </div>

          {/* Card body */}
          <div className="p-6">
            {/* Error state */}
            {dataError && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm mb-4">
                <FiAlertCircle className="flex-shrink-0" size={18} />
                {dataError}
              </div>
            )}

            {/* Loading state */}
            {loadingData ? (
              <div className="flex flex-col items-center justify-center py-14 gap-3">
                <Spinner size={32} />
                <p className="text-sm text-gray-400">Loading...</p>
              </div>
            ) : (
              <>
                {/* Step 1: Universities */}
                {step === 1 && (
                  <UniversityGrid
                    universities={universities}
                    selected={university}
                    onSelect={(uni) => {
                      setUniversity(uni);
                      setFaculty(null);
                      setDepartment(null);
                      setLevel('');
                    }}
                  />
                )}

                {/* Step 2: Faculties */}
                {step === 2 && (
                  <SearchableList
                    items={faculties}
                    selected={faculty}
                    onSelect={(f) => {
                      setFaculty(f);
                      setDepartment(null);
                    }}
                    getLabel={(f) => f.name}
                    getId={(f) => f.id || f._id}
                    placeholder="Search faculties..."
                  />
                )}

                {/* Step 3: Departments */}
                {step === 3 && (
                  <SearchableList
                    items={departments}
                    selected={department}
                    onSelect={setDepartment}
                    getLabel={(d) => d.name}
                    getId={(d) => d.id || d._id}
                    placeholder="Search departments..."
                  />
                )}

                {/* Step 4: Level */}
                {step === 4 && (
                  <LevelSelector
                    levels={levels}
                    selected={level}
                    onSelect={setLevel}
                  />
                )}
              </>
            )}
          </div>

          {/* Card footer — navigation */}
          <div className="px-6 pb-6 flex gap-3">
            {step > 1 && (
              <button
                onClick={handleBack}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors disabled:opacity-40"
              >
                <FiChevronLeft size={18} />
                Back
              </button>
            )}

            {step < TOTAL_STEPS ? (
              <button
                onClick={handleNext}
                disabled={!canNext() || loadingData}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
              >
                Continue
                <FiChevronRight size={18} />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                disabled={!level || saving}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
              >
                {saving ? (
                  <>
                    <Spinner size={18} />
                    Saving...
                  </>
                ) : (
                  <>
                    Finish Setup
                    <FiCheck size={18} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Selection summary beneath the card */}
        {(university || faculty || department || level) && (
          <div className="w-full max-w-lg mt-4 px-2">
            <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 flex flex-wrap gap-3">
              {university && (
                <SummaryChip
                  label={university.abbreviation || university.shortName || university.name}
                />
              )}
              {faculty && <SummaryChip label={faculty.name} />}
              {department && <SummaryChip label={department.name} />}
              {level && <SummaryChip label={level} highlight />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Summary chip ───────────────────────────────────────────────── */
const SummaryChip = ({ label, highlight }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
      highlight
        ? 'bg-accent/10 text-accent'
        : 'bg-primary/8 text-primary'
    }`}
    style={!highlight ? { backgroundColor: 'rgba(15,42,68,0.08)' } : {}}
  >
    <FiCheck size={11} />
    {label}
  </span>
);

export default Onboarding;
