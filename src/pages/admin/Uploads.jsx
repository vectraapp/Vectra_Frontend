import { useState, useEffect } from 'react';
import { FiCheck, FiX, FiUpload, FiExternalLink } from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { uploadsAPI } from '../../services/api';

export default function AdminUploads() {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [rejectId, setRejectId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    uploadsAPI.adminPending()
      .then((res) => setUploads(res.data?.data || []))
      .catch(() => toast.error('Failed to load uploads'))
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id) => {
    setActionId(id);
    try {
      await uploadsAPI.approve(id);
      setUploads((prev) => prev.filter((u) => u.id !== id));
      toast.success('Upload approved');
    } catch { toast.error('Failed to approve'); } finally { setActionId(null); }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) { toast.error('Please enter a rejection reason'); return; }
    setActionId(rejectId);
    try {
      await uploadsAPI.reject(rejectId, rejectReason);
      setUploads((prev) => prev.filter((u) => u.id !== rejectId));
      toast.success('Upload rejected');
      setRejectId(null);
      setRejectReason('');
    } catch { toast.error('Failed to reject'); } finally { setActionId(null); }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Pending Uploads</h1>
          <p className="text-gray-500 text-sm mt-1">{uploads.length} uploads awaiting review</p>
        </div>

        {/* Reject modal */}
        {rejectId && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
              <h3 className="font-bold text-gray-800 text-lg mb-2">Reject Upload</h3>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Enter rejection reason..."
                rows={3}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4"
              />
              <div className="flex gap-3">
                <button onClick={() => { setRejectId(null); setRejectReason(''); }} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
                <button onClick={handleReject} disabled={actionId === rejectId} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 disabled:opacity-50">
                  {actionId === rejectId ? 'Rejecting...' : 'Reject'}
                </button>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-24 animate-pulse" />)}</div>
        ) : uploads.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <FiUpload size={40} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No pending uploads</p>
          </div>
        ) : (
          <div className="space-y-3">
            {uploads.map((u) => (
              <div key={u.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${u.upload_type === 'textbook' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
                        {u.upload_type || 'Upload'}
                      </span>
                      {u.course_code && <span className="text-xs text-gray-500 font-medium">{u.course_code}</span>}
                    </div>
                    <p className="text-sm font-semibold text-gray-800">{u.title || u.course_name || 'Untitled'}</p>
                    {u.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{u.description}</p>}
                    {u.file_url && (
                      <a href={u.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2">
                        <FiExternalLink size={12} /> View file
                      </a>
                    )}
                    {u.user_email && <p className="text-xs text-gray-400 mt-1">By: {u.user_email}</p>}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => handleApprove(u.id)} disabled={actionId === u.id} className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-100 disabled:opacity-50">
                      <FiCheck size={14} /> Approve
                    </button>
                    <button onClick={() => setRejectId(u.id)} disabled={actionId === u.id} className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-100 disabled:opacity-50">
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
