import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FiArrowLeft, FiSend, FiCopy, FiCheck, FiUsers, FiHash,
  FiAlertCircle, FiLogOut, FiLoader,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import DashboardLayout from '../components/layout/DashboardLayout';
import { groupsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });

const formatDateLabel = (iso) => {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
};

const isSameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
    >
      {copied ? <FiCheck size={11} /> : <FiCopy size={11} />}
      {copied ? 'Copied' : label}
    </button>
  );
}

export default function StudyGroupChat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [group, setGroup] = useState(null);
  const [messages, setMessages] = useState([]);
  const [groupLoading, setGroupLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(true);
  const [error, setError] = useState(null);
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [leaveConfirm, setLeaveConfirm] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const pollRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchGroup = useCallback(async () => {
    try {
      const res = await groupsAPI.get(id);
      setGroup(res.data.data);
    } catch {
      setError('Failed to load group details.');
    } finally {
      setGroupLoading(false);
    }
  }, [id]);

  const fetchMessages = useCallback(async (silent = false) => {
    try {
      const res = await groupsAPI.getMessages(id);
      const msgs = res.data.data || [];
      setMessages(msgs);
      if (!silent) scrollToBottom();
    } catch {
      if (!silent) setError('Failed to load messages.');
    } finally {
      setMessagesLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchGroup();
    fetchMessages();
  }, [fetchGroup, fetchMessages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    pollRef.current = setInterval(() => fetchMessages(true), 5000);
    return () => clearInterval(pollRef.current);
  }, [fetchMessages]);

  const handleSend = async () => {
    const text = content.trim();
    if (!text || sending) return;
    setSending(true);
    setContent('');
    try {
      await groupsAPI.sendMessage(id, text);
      await fetchMessages(true);
    } catch {
      toast.error('Failed to send message');
      setContent(text);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleLeave = async () => {
    setLeaving(true);
    try {
      await groupsAPI.leave(id);
      toast.success('Left the group');
      navigate('/groups');
    } catch {
      toast.error('Failed to leave the group');
      setLeaving(false);
    }
  };

  const isOwnMessage = (msg) => msg.userId === user?.id || msg.userId === user?.sub;

  if (groupLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <FiLoader size={28} className="animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (error && !group) {
    return (
      <DashboardLayout>
        <div className="p-6 max-w-2xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-3">
            <FiAlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <p className="text-sm font-semibold text-red-700">{error}</p>
              <button
                onClick={() => navigate('/groups')}
                className="mt-3 text-sm font-semibold text-red-700 underline underline-offset-2"
              >
                Back to Groups
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="bg-primary text-white px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => navigate('/groups')}
            className="p-2 rounded-xl hover:bg-white/10 transition-colors"
            title="Back to groups"
          >
            <FiArrowLeft size={18} />
          </button>

          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <FiUsers size={16} />
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-base leading-tight truncate">{group?.name}</h1>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs text-white/70 flex items-center gap-1">
                <FiHash size={10} />
                {group?.courseCode}
              </span>
              <span className="text-xs text-white/70 flex items-center gap-1">
                <FiUsers size={10} />
                {group?.members?.length || 0} member{group?.members?.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {group?.inviteCode && (
              <div className="flex items-center gap-1.5 bg-white/10 rounded-xl px-3 py-1.5">
                <span className="text-xs text-white/80 font-mono">{group.inviteCode}</span>
                <CopyButton text={group.inviteCode} label="Copy" />
              </div>
            )}
            <button
              onClick={() => setLeaveConfirm(true)}
              title="Leave group"
              className="p-2 rounded-xl hover:bg-white/10 transition-colors text-white/70 hover:text-white"
            >
              <FiLogOut size={16} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 bg-gray-50">
          {messagesLoading ? (
            <div className="flex items-center justify-center py-12">
              <FiLoader size={24} className="animate-spin text-primary" />
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-14 h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center mb-4">
                <FiUsers size={24} className="text-gray-300" />
              </div>
              <p className="text-sm font-semibold text-gray-500">No messages yet</p>
              <p className="text-xs text-gray-400 mt-1">Be the first to send a message</p>
            </div>
          ) : (
            messages.map((msg, idx) => {
              const own = isOwnMessage(msg);
              const showDateSeparator = idx === 0 || !isSameDay(messages[idx - 1].createdAt, msg.createdAt);
              const prevMsg = idx > 0 ? messages[idx - 1] : null;
              const showSenderName = !own && (!prevMsg || prevMsg.userId !== msg.userId || showDateSeparator);

              return (
                <div key={msg.id}>
                  {showDateSeparator && (
                    <div className="flex items-center gap-3 my-4">
                      <div className="flex-1 h-px bg-gray-200" />
                      <span className="text-xs font-semibold text-gray-400 px-3 py-1 bg-white rounded-full border border-gray-100">
                        {formatDateLabel(msg.createdAt)}
                      </span>
                      <div className="flex-1 h-px bg-gray-200" />
                    </div>
                  )}
                  <div className={`flex ${own ? 'justify-end' : 'justify-start'} mb-0.5`}>
                    <div className={`max-w-[72%] ${own ? 'items-end' : 'items-start'} flex flex-col`}>
                      {showSenderName && (
                        <span className="text-xs font-semibold text-gray-500 mb-1 px-1">
                          {msg.userFullName || 'Member'}
                        </span>
                      )}
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          own
                            ? 'bg-primary text-white rounded-br-md'
                            : 'bg-white text-gray-800 border border-gray-100 rounded-bl-md shadow-sm'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className={`text-xs mt-0.5 px-1 ${own ? 'text-gray-400' : 'text-gray-400'}`}>
                        {formatTime(msg.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div className="bg-white border-t border-gray-100 px-4 py-3 flex-shrink-0">
          <div className="flex items-end gap-3 max-w-4xl mx-auto">
            <textarea
              ref={inputRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message... (Enter to send)"
              rows={1}
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"
              style={{ maxHeight: '120px', overflowY: 'auto' }}
            />
            <button
              onClick={handleSend}
              disabled={!content.trim() || sending}
              className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            >
              {sending ? <FiLoader size={16} className="animate-spin" /> : <FiSend size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Leave Confirm Dialog */}
      {leaveConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-primary mb-2">Leave Group?</h3>
            <p className="text-sm text-gray-500 mb-6">
              You will no longer have access to this group's messages. You can rejoin with the invite code.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setLeaveConfirm(false)}
                disabled={leaving}
                className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLeave}
                disabled={leaving}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {leaving ? <FiLoader size={14} className="animate-spin" /> : null}
                {leaving ? 'Leaving...' : 'Leave Group'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
