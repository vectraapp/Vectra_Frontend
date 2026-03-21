import { useState, useEffect } from 'react';
import {
  FiShare2, FiCopy, FiCheck, FiAlertCircle, FiLoader,
  FiX, FiGift, FiInbox, FiKey, FiCalendar,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { sharesAPI } from '../services/api';

const TABS = [
  { id: 'my-shares', label: 'My Shares', icon: FiShare2 },
  { id: 'shared-with-me', label: 'Shared With Me', icon: FiInbox },
  { id: 'redeem', label: 'Redeem Code', icon: FiKey },
];

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' })
    : '-';

function CopyCodeButton({ code }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors font-medium"
    >
      {copied ? <FiCheck size={12} className="text-accent" /> : <FiCopy size={12} />}
      {copied ? 'Copied' : 'Copy Code'}
    </button>
  );
}

function StatusBadge({ isActive, expiresAt }) {
  const expired = expiresAt && new Date(expiresAt) < new Date();
  if (!isActive || expired) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-500">
        Inactive
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-accent/10 text-accent">
      Active
    </span>
  );
}

function TypeBadge({ codeType }) {
  const type = (codeType || '').toLowerCase();
  const isLecture = type.includes('lecture');
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ${
        isLecture ? 'bg-primary/10 text-primary' : 'bg-purple-100 text-purple-700'
      }`}
    >
      {isLecture ? 'Lecture' : 'Question'}
    </span>
  );
}

function EmptyState({ icon: Icon, message }) {
  return (
    <div className="py-16 text-center">
      <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Icon size={24} className="text-gray-400" />
      </div>
      <p className="text-sm font-semibold text-gray-500">{message}</p>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="py-8 px-4">
      <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-3">
        <FiAlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={18} />
        <div>
          <p className="text-sm font-semibold text-red-700">{message}</p>
          {onRetry && (
            <button onClick={onRetry} className="mt-2 text-sm text-red-600 underline underline-offset-2">
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SharesTable({ shares, loading, error, onRetry, emptyMessage, showSharedBy = false, onDeactivate }) {
  if (loading) {
    return (
      <div className="py-12 flex items-center justify-center">
        <FiLoader size={24} className="animate-spin text-primary" />
      </div>
    );
  }
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!shares.length) return <EmptyState icon={FiShare2} message={emptyMessage} />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50">
            <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Code</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Type</th>
            {showSharedBy && (
              <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Shared By</th>
            )}
            <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Status</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Created</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Expires</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {shares.map((share) => (
            <tr key={share.id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-4 py-3">
                <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded-lg text-gray-700">
                  {share.shareCode}
                </span>
              </td>
              <td className="px-4 py-3">
                <TypeBadge codeType={share.codeType} />
              </td>
              {showSharedBy && (
                <td className="px-4 py-3 text-gray-600 text-xs">{share.sharedByName || '-'}</td>
              )}
              <td className="px-4 py-3">
                <StatusBadge isActive={share.isActive} expiresAt={share.expiresAt} />
              </td>
              <td className="px-4 py-3 text-gray-500 text-xs">
                <span className="flex items-center gap-1">
                  <FiCalendar size={11} />
                  {formatDate(share.createdAt)}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-500 text-xs">
                {share.expiresAt ? formatDate(share.expiresAt) : 'Never'}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <CopyCodeButton code={share.shareCode} />
                  {!showSharedBy && share.isActive && onDeactivate && (
                    <button
                      onClick={() => onDeactivate(share.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors font-medium"
                    >
                      <FiX size={11} />
                      Deactivate
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Sharing() {
  const [activeTab, setActiveTab] = useState('my-shares');

  const [myShares, setMyShares] = useState([]);
  const [mySharesLoading, setMySharesLoading] = useState(true);
  const [mySharesError, setMySharesError] = useState(null);

  const [sharedWithMe, setSharedWithMe] = useState([]);
  const [sharedWithMeLoading, setSharedWithMeLoading] = useState(true);
  const [sharedWithMeError, setSharedWithMeError] = useState(null);

  const [redeemCode, setRedeemCode] = useState('');
  const [redeeming, setRedeeming] = useState(false);

  const fetchMyShares = async () => {
    setMySharesLoading(true);
    setMySharesError(null);
    try {
      const res = await sharesAPI.getMyShares();
      setMyShares(res.data.data || []);
    } catch {
      setMySharesError('Failed to load your shares.');
    } finally {
      setMySharesLoading(false);
    }
  };

  const fetchSharedWithMe = async () => {
    setSharedWithMeLoading(true);
    setSharedWithMeError(null);
    try {
      const res = await sharesAPI.getSharedWithMe();
      setSharedWithMe(res.data.data || []);
    } catch {
      setSharedWithMeError('Failed to load shared items.');
    } finally {
      setSharedWithMeLoading(false);
    }
  };

  useEffect(() => {
    fetchMyShares();
    fetchSharedWithMe();
  }, []);

  const handleDeactivate = async (shareId) => {
    try {
      await sharesAPI.deactivate(shareId);
      toast.success('Share deactivated');
      setMyShares((prev) =>
        prev.map((s) => (s.id === shareId ? { ...s, isActive: false } : s))
      );
    } catch {
      toast.error('Failed to deactivate share');
    }
  };

  const handleRedeem = async () => {
    const code = redeemCode.trim();
    if (!code) {
      toast.error('Please enter a share code');
      return;
    }
    setRedeeming(true);
    try {
      await sharesAPI.redeem(code);
      toast.success('Code redeemed successfully');
      setRedeemCode('');
      await fetchSharedWithMe();
      setActiveTab('shared-with-me');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Invalid or expired share code');
    } finally {
      setRedeeming(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-primary">Sharing Hub</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your share codes and redeemed content</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon size={15} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          {activeTab === 'my-shares' && (
            <SharesTable
              shares={myShares}
              loading={mySharesLoading}
              error={mySharesError}
              onRetry={fetchMyShares}
              emptyMessage="You have not created any shares yet"
              onDeactivate={handleDeactivate}
            />
          )}

          {activeTab === 'shared-with-me' && (
            <SharesTable
              shares={sharedWithMe}
              loading={sharedWithMeLoading}
              error={sharedWithMeError}
              onRetry={fetchSharedWithMe}
              emptyMessage="Nothing has been shared with you yet"
              showSharedBy
            />
          )}

          {activeTab === 'redeem' && (
            <div className="p-8 max-w-md mx-auto text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <FiGift size={28} className="text-primary" />
              </div>
              <h2 className="text-lg font-bold text-primary mb-1">Redeem a Share Code</h2>
              <p className="text-sm text-gray-500 mb-6">
                Enter the code shared with you to access lectures or past questions.
              </p>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={redeemCode}
                  onChange={(e) => setRedeemCode(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRedeem()}
                  placeholder="Enter share code"
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm text-center font-mono tracking-wider"
                />
              </div>
              <button
                onClick={handleRedeem}
                disabled={redeeming || !redeemCode.trim()}
                className="w-full mt-3 px-4 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {redeeming ? <FiLoader size={16} className="animate-spin" /> : <FiKey size={16} />}
                {redeeming ? 'Redeeming...' : 'Redeem Code'}
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
