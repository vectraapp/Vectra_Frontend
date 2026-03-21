import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiUser, FiMail, FiEdit3, FiSave, FiX, FiCalendar,
  FiShield, FiAlertTriangle, FiLoader, FiAlertCircle,
  FiBook, FiLayers, FiMapPin,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { usersAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })
    : '-';

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl px-4 py-3">
      <div className="flex items-center gap-1.5 mb-1">
        <Icon size={12} className="text-gray-400" />
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-sm font-semibold text-primary">{value || 'Not set'}</p>
    </div>
  );
}

function RoleBadge({ role }) {
  const configs = {
    admin: 'bg-red-100 text-red-700',
    super_admin: 'bg-red-100 text-red-700',
    student: 'bg-accent/10 text-accent',
    user: 'bg-primary/10 text-primary',
  };
  const label =
    role === 'super_admin'
      ? 'Super Admin'
      : role
      ? role.charAt(0).toUpperCase() + role.slice(1)
      : 'Student';
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${configs[role] || 'bg-gray-100 text-gray-600'}`}>
      <FiShield size={11} />
      {label}
    </span>
  );
}

export default function Profile() {
  const { user, refreshUser, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await usersAPI.getProfile();
      const data = res.data.data;
      setProfile(data);
      setFullName(data.fullName || '');
    } catch {
      setError('Failed to load profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!fullName.trim()) {
      toast.error('Full name cannot be empty');
      return;
    }
    setSaving(true);
    try {
      await usersAPI.updateProfile({ fullName: fullName.trim() });
      await refreshUser();
      setProfile((prev) => ({ ...prev, fullName: fullName.trim() }));
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setFullName(profile?.fullName || '');
    setIsEditing(false);
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await usersAPI.deleteAccount();
      toast.success('Account deleted');
      await logout();
      navigate('/');
    } catch {
      toast.error('Failed to delete account. Please contact support.');
      setDeleting(false);
      setDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full py-24">
          <FiLoader size={28} className="animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="p-6 max-w-2xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-3">
            <FiAlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <p className="text-sm font-semibold text-red-700">{error}</p>
              <button onClick={fetchProfile} className="mt-2 text-sm text-red-600 underline underline-offset-2">
                Try again
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const initials = (profile?.fullName || user?.fullName || 'U')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        {/* Profile header */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-primary to-primary/80" />
          <div className="px-6 pb-6 -mt-10">
            <div className="flex items-end justify-between mb-4">
              <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center border-4 border-white shadow-md">
                <span className="text-2xl font-bold text-white">{initials}</span>
              </div>
              <RoleBadge role={profile?.role} />
            </div>
            <h1 className="text-xl font-bold text-primary">{profile?.fullName}</h1>
            <p className="text-sm text-gray-500">{profile?.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
              <FiCalendar size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Member since</p>
              <p className="text-sm font-semibold text-primary">{formatDate(profile?.createdAt)}</p>
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
              <FiShield size={16} className="text-accent" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Account Role</p>
              <p className="text-sm font-semibold text-primary capitalize">{profile?.role || 'Student'}</p>
            </div>
          </div>
        </div>

        {/* Edit full name */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FiUser size={16} className="text-primary" />
              <h2 className="text-sm font-bold text-primary">Full Name</h2>
            </div>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
              >
                <FiEdit3 size={12} />
                Edit
              </button>
            ) : (
              <button
                onClick={handleCancelEdit}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <FiX size={12} />
                Cancel
              </button>
            )}
          </div>
          <div className="px-5 py-4">
            {isEditing ? (
              <div className="flex gap-3">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                  placeholder="Your full name"
                  autoFocus
                />
                <button
                  onClick={handleSave}
                  disabled={saving || !fullName.trim()}
                  className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60"
                >
                  {saving ? <FiLoader size={14} className="animate-spin" /> : <FiSave size={14} />}
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            ) : (
              <p className="text-sm text-primary font-medium">{profile?.fullName || 'Not set'}</p>
            )}
          </div>
        </div>

        {/* Read-only info */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <h2 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
            <FiBook size={15} />
            Academic Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <InfoCard icon={FiMail} label="Email" value={profile?.email} />
            <InfoCard icon={FiMapPin} label="University" value={profile?.universityId} />
            <InfoCard icon={FiBook} label="Department" value={profile?.departmentId} />
            <InfoCard icon={FiLayers} label="Level" value={profile?.level} />
          </div>
        </div>

        {/* Danger zone */}
        <div className="bg-white border-2 border-red-200 rounded-2xl p-5">
          <h2 className="text-sm font-bold text-red-600 mb-1 flex items-center gap-2">
            <FiAlertTriangle size={15} />
            Danger Zone
          </h2>
          <p className="text-xs text-gray-500 mb-4">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button
            onClick={() => setDeleteConfirm(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors"
          >
            <FiAlertTriangle size={14} />
            Delete Account
          </button>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <FiAlertTriangle size={22} className="text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">Delete Account?</h3>
            <p className="text-sm text-gray-500 mb-6">
              This will permanently delete your account, all your data, uploads, and shares. This action
              <span className="font-semibold text-red-600"> cannot be undone</span>.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(false)}
                disabled={deleting}
                className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {deleting ? <FiLoader size={14} className="animate-spin" /> : null}
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
