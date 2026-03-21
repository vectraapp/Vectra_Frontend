import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiUsers, FiPlus, FiLogIn, FiCopy, FiCheck, FiChevronRight,
  FiCalendar, FiHash, FiX, FiAlertCircle, FiLoader,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { groupsAPI } from '../services/api';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' });

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      title="Copy invite code"
      className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
    >
      {copied ? <FiCheck size={12} className="text-accent" /> : <FiCopy size={12} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function CreateGroupModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ name: '', courseCode: '', description: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.courseCode.trim()) {
      toast.error('Group name and course code are required');
      return;
    }
    setSubmitting(true);
    try {
      await onCreate(form);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-primary">Create Study Group</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <FiX size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Group Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. MTH 201 Study Crew"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Course Code <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.courseCode}
              onChange={(e) => setForm((p) => ({ ...p, courseCode: e.target.value.toUpperCase() }))}
              placeholder="e.g. MTH201"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Description <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="What is this group for?"
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {submitting ? <FiLoader size={16} className="animate-spin" /> : <FiPlus size={16} />}
              {submitting ? 'Creating...' : 'Create Group'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function StudyGroups() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await groupsAPI.getMyGroups();
      setGroups(res.data.data || []);
    } catch (err) {
      setError('Failed to load study groups. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (form) => {
    try {
      await groupsAPI.create(form);
      toast.success('Study group created successfully');
      await fetchGroups();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to create group');
      throw err;
    }
  };

  const handleJoin = async () => {
    const code = joinCode.trim();
    if (!code) {
      toast.error('Please enter an invite code');
      return;
    }
    setJoining(true);
    try {
      await groupsAPI.join(code);
      toast.success('Joined group successfully');
      setJoinCode('');
      await fetchGroups();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to join group. Check the invite code.');
    } finally {
      setJoining(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary">Study Groups</h1>
            <p className="text-sm text-gray-500 mt-0.5">Collaborate with classmates on shared courses</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
          >
            <FiPlus size={16} />
            Create Group
          </button>
        </div>

        {/* Join Group */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-6">
          <h2 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
            <FiLogIn size={16} />
            Join a Group
          </h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
              placeholder="Enter invite code"
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            />
            <button
              onClick={handleJoin}
              disabled={joining}
              className="px-5 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-accent/90 transition-colors disabled:opacity-60 flex items-center gap-2"
            >
              {joining ? <FiLoader size={15} className="animate-spin" /> : null}
              {joining ? 'Joining...' : 'Join'}
            </button>
          </div>
        </div>

        {/* Groups List */}
        {loading ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-2/3 mb-3" />
                <div className="h-4 bg-gray-100 rounded w-1/3 mb-4" />
                <div className="flex gap-2">
                  <div className="h-8 bg-gray-100 rounded-lg w-24" />
                  <div className="h-8 bg-gray-100 rounded-lg w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-3">
            <FiAlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <p className="text-sm font-semibold text-red-700">Error loading groups</p>
              <p className="text-sm text-red-600 mt-0.5">{error}</p>
              <button
                onClick={fetchGroups}
                className="mt-3 text-sm font-semibold text-red-700 underline underline-offset-2 hover:no-underline"
              >
                Try again
              </button>
            </div>
          </div>
        ) : groups.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiUsers size={28} className="text-primary" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-2">No study groups yet</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              Create one or join with an invite code to start collaborating with classmates.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <FiPlus size={16} />
              Create Your First Group
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {groups.map((group) => (
              <div
                key={group.id}
                onClick={() => navigate(`/groups/${group.id}`)}
                className="bg-white border border-gray-100 rounded-2xl p-5 cursor-pointer hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-primary truncate text-base group-hover:text-accent transition-colors">
                      {group.name}
                    </h3>
                    <span className="inline-block mt-1 text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                      {group.courseCode}
                    </span>
                  </div>
                  <FiChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-colors mt-1 flex-shrink-0" />
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <FiUsers size={12} />
                    {group.memberCount || 0} member{group.memberCount !== 1 ? 's' : ''}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiCalendar size={12} />
                    {formatDate(group.createdAt)}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <FiHash size={11} />
                    <span className="font-mono text-xs text-gray-700">{group.inviteCode}</span>
                  </span>
                  <CopyButton text={group.inviteCode} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showCreateModal && (
        <CreateGroupModal onClose={() => setShowCreateModal(false)} onCreate={handleCreate} />
      )}
    </DashboardLayout>
  );
}
