import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiSend,
  FiCpu,
  FiUser,
  FiTrash2,
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import { aiAPI } from '../services/api';
import { toast } from 'react-toastify';

const INITIAL_GREETING = {
  id: '__greeting__',
  role: 'assistant',
  content: 'I am your AI study assistant. How can I help you study?',
};

function ChatBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-7 h-7 bg-accent/15 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5">
          <FiCpu className="text-accent" size={14} />
        </div>
      )}

      <div
        className={`max-w-[75%] sm:max-w-[65%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-primary text-white rounded-br-sm'
            : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-sm'
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>

      {isUser && (
        <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mb-0.5">
          <FiUser className="text-white" size={13} />
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 justify-start">
      <div className="w-7 h-7 bg-accent/15 rounded-full flex items-center justify-center flex-shrink-0">
        <FiCpu className="text-accent" size={14} />
      </div>
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1.5 items-center h-4">
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

export default function AIChat() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const lectureId = searchParams.get('lectureId') || null;
  const topic = searchParams.get('topic') || null;

  const [messages, setMessages] = useState([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  // Load chat history on mount when lectureId is present
  useEffect(() => {
    if (!lectureId) return;

    async function loadHistory() {
      setLoadingHistory(true);
      try {
        const res = await aiAPI.getChatHistory(lectureId);
        const history = res.data.data || [];
        if (history.length > 0) {
          const mapped = history.map((item) => ({
            id: item.id,
            role: item.role,
            content: item.message,
          }));
          setMessages([INITIAL_GREETING, ...mapped]);
        }
      } catch {
        // Silently ignore — history may not exist yet
      } finally {
        setLoadingHistory(false);
      }
    }

    loadHistory();
  }, [lectureId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || sending) return;

    const userMessage = { id: Date.now(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setSending(true);

    // Build history array from current messages (excluding greeting)
    const history = messages
      .filter((m) => m.id !== '__greeting__')
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await aiAPI.chat(lectureId, text, history);
      const payload = res.data.data;
      const aiText = payload?.response || payload?.message || 'No response received.';
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', content: aiText },
      ]);
    } catch (err) {
      toast.error('Failed to get a response. Please try again.');
      // Remove the optimistic user message on error
      setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
      setInput(text);
    } finally {
      setSending(false);
      textareaRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to clear this chat? This cannot be undone.'
    );
    if (!confirmed) return;

    if (lectureId) {
      try {
        await aiAPI.clearChatHistory(lectureId);
      } catch {
        toast.error('Failed to clear chat history.');
        return;
      }
    }

    setMessages([INITIAL_GREETING]);
    toast.success('Chat cleared.');
  };

  return (
    <DashboardLayout>
      {/* Full-height flex column within the layout's scrollable main */}
      <div className="flex flex-col h-full bg-neutral-light">

        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate(-1)}
              className="p-1.5 text-gray-500 hover:text-primary transition-colors flex-shrink-0"
              aria-label="Go back"
            >
              <FiArrowLeft size={18} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiCpu className="text-accent" size={14} />
                </div>
                <h1 className="font-semibold text-gray-900 text-sm truncate">AI Study Assistant</h1>
              </div>
              {topic && (
                <p className="text-xs text-gray-500 truncate mt-0.5 pl-9">
                  Topic: {decodeURIComponent(topic)}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleClearChat}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 flex-shrink-0"
          >
            <FiTrash2 size={13} />
            Clear chat
          </button>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
          {loadingHistory && (
            <p className="text-center text-xs text-gray-400 py-2">Loading chat history...</p>
          )}

          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}

          {sending && <TypingIndicator />}

          <div ref={bottomRef} />
        </div>

        {/* Input bar */}
        <div className="bg-white border-t border-gray-100 px-4 py-4 flex-shrink-0">
          <div className="flex items-end gap-3 max-w-4xl mx-auto">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your lecture..."
              rows={1}
              className="flex-1 resize-none border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all max-h-32 scrollbar-hide"
              style={{ overflowY: 'auto' }}
              disabled={sending}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || sending}
              className="w-11 h-11 bg-accent text-white rounded-xl flex items-center justify-center transition-all hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 shadow-sm"
              aria-label="Send message"
            >
              <FiSend size={17} />
            </button>
          </div>
          <p className="text-xs text-center text-gray-300 mt-2">
            Press Enter to send, Shift+Enter for new line.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
