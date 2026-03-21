import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FiUser, FiSave, FiLoader, FiAlertTriangle, FiX,
  FiFileText, FiMail, FiHelpCircle, FiMonitor,
  FiShield, FiChevronRight,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { usersAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

function SectionHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
      <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
        <Icon size={16} className="text-primary" />
      </div>
      <div>
        <h2 className="text-sm font-bold text-primary">{title}</h2>
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

export default function Settings() {
  const { user, refreshUser, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [saving, setSaving] = useState(false);

  const [deleteStep, setDeleteStep] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const handleSaveName = async () => {
    if (!fullName.trim()) {
      toast.error('Full name cannot be empty');
      return;
    }
    setSaving(true);
    try {
      await usersAPI.updateProfile({ fullName: fullName.trim() });
      await refreshUser();
      toast.success('Name updated successfully');
    } catch {
      toast.error('Failed to update name');
    } finally {
      setSaving(false);
    }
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
      setDeleteStep(0);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-2xl mx-auto space-y-5">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-primary">Settings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your account preferences</p>
        </div>

        {/* Account */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <SectionHeader icon={FiUser} title="Account" subtitle="Update your display name" />
          <div className="px-5 py-4">
            <label className="block text-xs font-semibold text-gray-600 mb-2">Full Name</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                placeholder="Your full name"
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
              <button
                onClick={handleSaveName}
                disabled={saving || !fullName.trim()}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {saving ? <FiLoader size={14} className="animate-spin" /> : <FiSave size={14} />}
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
            <div className="mt-3 text-xs text-gray-400">
              Email: <span className="text-gray-600 font-medium">{user?.email}</span>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <SectionHeader icon={FiMonitor} title="Appearance" />
          <div className="px-5 py-4">
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
              <FiMonitor size={16} className="text-gray-400" />
              <p className="text-sm text-gray-500">Theme customization coming soon</p>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <SectionHeader icon={FiShield} title="Legal" />
          <div className="divide-y divide-gray-50">
            <Link
              to="/legal/terms"
              className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <FiFileText size={15} className="text-gray-400" />
                <span className="text-sm text-gray-700 font-medium">Terms of Service</span>
              </div>
              <FiChevronRight size={15} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
            </Link>
            <Link
              to="/legal/privacy"
              className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <FiShield size={15} className="text-gray-400" />
                <span className="text-sm text-gray-700 font-medium">Privacy Policy</span>
              </div>
              <FiChevronRight size={15} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
            </Link>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <SectionHeader icon={FiHelpCircle} title="Support" />
          <div className="px-5 py-4">
            <div className="flex items-center gap-3">
              <FiMail size={15} className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Contact us at</p>
                <a
                  href="mailto:legal@vectra.app"
                  className="text-sm font-semibold text-accent hover:underline underline-offset-2"
                >
                  legal@vectra.app
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white border-2 border-red-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-red-100 flex items-center gap-3">
            <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <FiAlertTriangle size={16} className="text-red-500" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-red-600">Danger Zone</h2>
              <p className="text-xs text-gray-500 mt-0.5">Irreversible account actions</p>
            </div>
          </div>
          <div className="px-5 py-4">
            <p className="text-xs text-gray-500 mb-4">
              Deleting your account will permanently remove all your data, uploads, shares, and group memberships.
              This action cannot be undone.
            </p>
            {deleteStep === 0 && (
              <button
                onClick={() => setDeleteStep(1)}
                className="flex items-center gap-2 px-4 py-2.5 border-2 border-red-300 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors"
              >
                <FiAlertTriangle size={14} />
                Delete Account
              </button>
            )}
            {deleteStep === 1 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-red-700 mb-3">
                  Are you sure? This cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteStep(0)}
                    disabled={deleting}
                    className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-white transition-colors"
                  >
                    <FiX size={14} />
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    disabled={deleting}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors disabled:opacity-60"
                  >
                    {deleting ? <FiLoader size={14} className="animate-spin" /> : <FiAlertTriangle size={14} />}
                    {deleting ? 'Deleting...' : 'Yes, Delete My Account'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
