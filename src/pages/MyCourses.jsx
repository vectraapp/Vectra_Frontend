import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiBook,
  FiBookOpen,
  FiGrid,
  FiChevronRight,
  FiAlertCircle,
  FiLoader,
  FiUser,
  FiMapPin,
  FiLayers,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { usersAPI, dataAPI } from '../services/api';

const MyCourses = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [firstSemester, setFirstSemester] = useState([]);
  const [secondSemester, setSecondSemester] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoadingProfile(true);
    setError(null);
    try {
      const res = await usersAPI.getProfile();
      const data = res.data.data;
      setProfile(data);
      if (data?.departmentId && data?.level) {
        fetchCourses(data.departmentId, data.level);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to load profile.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoadingProfile(false);
    }
  };

  const fetchCourses = async (departmentId, level) => {
    setLoadingCourses(true);
    try {
      const res = await dataAPI.courses(departmentId, level);
      const courses = res.data.data || [];
      const first = courses.filter(
        (c) =>
          c.semester === 'First Semester' ||
          c.semester === '1' ||
          c.semester === 1 ||
          (Array.isArray(c.semesters) && c.semesters.includes('First Semester'))
      );
      const second = courses.filter(
        (c) =>
          c.semester === 'Second Semester' ||
          c.semester === '2' ||
          c.semester === 2 ||
          (Array.isArray(c.semesters) && c.semesters.includes('Second Semester'))
      );
      // If no semester field, split evenly by order
      if (first.length === 0 && second.length === 0 && courses.length > 0) {
        const mid = Math.ceil(courses.length / 2);
        setFirstSemester(courses.slice(0, mid));
        setSecondSemester(courses.slice(mid));
      } else {
        setFirstSemester(first);
        setSecondSemester(second);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to load courses.';
      toast.error(msg);
    } finally {
      setLoadingCourses(false);
    }
  };

  const getCourseCode = (course) => course.code || course.course_code || '';

  const CourseCard = ({ course }) => {
    const code = getCourseCode(course);
    return (
      <div
        onClick={() => navigate(`/course/${code}`)}
        className="bg-white border border-gray-100 rounded-2xl p-5 cursor-pointer hover:shadow-md hover:border-accent/30 transition-all group"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="w-11 h-11 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
            <FiBookOpen className="text-accent" size={20} />
          </div>
          {(course.credit_units || course.units) && (
            <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">
              {course.credit_units || course.units} units
            </span>
          )}
        </div>
        <p className="text-sm font-bold text-primary mb-1">{code}</p>
        <p className="text-sm text-gray-600 leading-snug line-clamp-2">
          {course.title || course.name || 'Untitled Course'}
        </p>
        <div className="mt-4 flex items-center text-accent text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          <span>View course</span>
          <FiChevronRight size={14} className="ml-1" />
        </div>
      </div>
    );
  };

  const SemesterSection = ({ title, courses }) => {
    if (courses.length === 0) return null;
    return (
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 bg-accent rounded-full" />
          <h2 className="text-base font-bold text-primary uppercase tracking-wide">
            {title}
          </h2>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {courses.length} {courses.length === 1 ? 'course' : 'courses'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {courses.map((course, idx) => (
            <CourseCard key={getCourseCode(course) || idx} course={course} />
          ))}
        </div>
      </section>
    );
  };

  if (loadingProfile) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full py-40">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 text-sm">Loading your courses...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full py-40">
          <div className="text-center max-w-sm">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiAlertCircle className="text-red-500" size={28} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Something went wrong</h3>
            <p className="text-gray-500 text-sm mb-5">{error}</p>
            <button
              onClick={fetchProfile}
              className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const totalCourses = firstSemester.length + secondSemester.length;

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Page header */}
        <div className="mb-8">
          <div className="bg-primary rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-56 h-56 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold mb-1">My Courses</h1>
                {profile && (
                  <div className="flex flex-wrap gap-3 mt-2">
                    {profile.university && (
                      <span className="inline-flex items-center gap-1.5 text-white/80 text-sm">
                        <FiMapPin size={13} />
                        {profile.university}
                      </span>
                    )}
                    {profile.department && (
                      <span className="inline-flex items-center gap-1.5 text-white/80 text-sm">
                        <FiBook size={13} />
                        {profile.department}
                      </span>
                    )}
                    {profile.level && (
                      <span className="inline-flex items-center gap-1.5 text-white/80 text-sm">
                        <FiLayers size={13} />
                        {profile.level}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <Link
                to="/browse"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors self-start sm:self-auto"
              >
                <FiGrid size={16} />
                Browse Questions
              </Link>
            </div>
          </div>
        </div>

        {/* Profile incomplete warning */}
        {profile && !profile.departmentId && (
          <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <FiAlertCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={18} />
            <div className="flex-1">
              <p className="font-medium text-amber-800 text-sm">Profile incomplete</p>
              <p className="text-amber-700 text-sm mt-0.5">
                Complete your academic profile to see your courses.
              </p>
            </div>
            <Link
              to="/profile"
              className="text-amber-700 font-medium text-sm hover:underline flex-shrink-0"
            >
              Edit Profile
            </Link>
          </div>
        )}

        {/* Courses */}
        {loadingCourses ? (
          <div className="flex items-center justify-center py-24">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Loading courses...</p>
            </div>
          </div>
        ) : totalCourses === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-20 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiBook className="text-gray-300" size={32} />
            </div>
            <h3 className="font-bold text-gray-700 mb-2">No courses found</h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto mb-6">
              We could not find courses for your department and level. Try browsing manually.
            </p>
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-accent/90 transition-colors"
            >
              <FiGrid size={16} />
              Browse All Courses
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-500 text-sm">
                {totalCourses} {totalCourses === 1 ? 'course' : 'courses'} for{' '}
                {profile?.level || 'your level'}
              </p>
              <Link
                to="/profile"
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors"
              >
                <FiUser size={14} />
                Edit Profile
              </Link>
            </div>
            <SemesterSection title="First Semester" courses={firstSemester} />
            <SemesterSection title="Second Semester" courses={secondSemester} />
          </>
        )}

        {/* Footer CTA */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm mb-3">
            Looking for courses from other departments?
          </p>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-primary/20 transition-colors"
          >
            <FiGrid size={16} />
            Explore Other Departments
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyCourses;
