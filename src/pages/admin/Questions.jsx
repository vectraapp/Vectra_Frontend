import { useState, useEffect } from 'react';
import { FiCheck, FiX, FiFileText, FiAlertCircle } from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { questionsAPI } from '../../services/api';

const statusBadge = (status) => {
  if (status === 'approved') return 'bg-green-100 text-green-700';
  if (status === 'rejected') return 'bg-red-100 text-red-700';
  return 'bg-yellow-100 text-yellow-700';
};

export default function AdminQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [rejectId, setRejectId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    questionsAPI.adminPending()
      .then((res) => setQuestions(res.data?.data || []))
      .catch(() => toast.error('Failed to load questions'))
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id) => {
    setActionId(id);
    try {
      await questionsAPI.approve(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      toast.success('Question approved');
    } catch { toast.error('Failed to approve'); } finally { setActionId(null); }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) { toast.error('Please enter a rejection reason'); return; }
    setActionId(rejectId);
    try {
      await questionsAPI.reject(rejectId, rejectReason);
      setQuestions((prev) => prev.filter((q) => q.id !== rejectId));
      toast.success('Question rejected');
      setRejectId(null);
      setRejectReason('');
    } catch { toast.error('Failed to reject'); } finally { setActionId(null); }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Pending Questions</h1>
          <p className="text-gray-500 text-sm mt-1">{questions.length} questions awaiting review</p>
        </div>

        {/* Reject modal */}
        {rejectId && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
              <h3 className="font-bold text-gray-800 text-lg mb-2">Reject Question</h3>
              <p className="text-sm text-gray-500 mb-4">Provide a reason for rejection</p>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Enter rejection reason..."
                rows={3}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4"
              />
              <div className="flex gap-3">
                <button onClick={() => { setRejectId(null); setRejectReason(''); }} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
                <button onClick={handleReject} disabled={actionId === rejectId} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 disabled:opacity-50">
                  {actionId === rejectId ? 'Rejecting...' : 'Reject'}
                </button>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-24 animate-pulse" />)}
          </div>
        ) : questions.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <FiFileText size={40} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No pending questions</p>
            <p className="text-gray-300 text-sm mt-1">All submissions have been reviewed</p>
          </div>
        ) : (
          <div className="space-y-3">
            {questions.map((q) => (
              <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="text-xs font-semibold bg-primary/10 text-primary px-2.5 py-1 rounded-full">{q.courseCode}</span>
                      <span className="text-xs text-gray-400">{q.year || q.session}</span>
                      <span className="text-xs text-gray-400">{q.questionType}</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusBadge(q.status || 'pending')}`}>{q.status || 'pending'}</span>
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-2">{q.questionText || q.title || 'No preview available'}</p>
                    {q.uploadedBy && <p className="text-xs text-gray-400 mt-2">Submitted by: {q.uploadedBy}</p>}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleApprove(q.id)}
                      disabled={actionId === q.id}
                      className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-100 transition-all disabled:opacity-50"
                    >
                      <FiCheck size={14} /> Approve
                    </button>
                    <button
                      onClick={() => setRejectId(q.id)}
                      disabled={actionId === q.id}
                      className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-100 transition-all disabled:opacity-50"
                    >
                      <FiX size={14} /> Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
