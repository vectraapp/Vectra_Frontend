import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const Section = ({ number, title, children }) => (
  <div className="mb-8">
    <h2 className="text-lg font-bold text-gray-900 mb-3">{number}. {title}</h2>
    {children}
  </div>
);

const Bullet = ({ text }) => (
  <div className="flex items-start gap-3 mb-2">
    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
    <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
  </div>
);

const P = ({ children }) => <p className="text-gray-600 text-sm leading-relaxed mb-3">{children}</p>;

export default function Privacy() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/" className="p-2 rounded-xl bg-white border border-gray-200 hover:border-primary/30 transition-colors text-gray-500 hover:text-primary">
            <FiArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Privacy Policy</h1>
            <p className="text-sm text-gray-400 mt-0.5">Last updated: March 2026</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <P>This Privacy Policy explains how Vectra ("we", "us", or "our") collects, uses, and protects your personal information when you use our platform.</P>

          <Section number="1" title="Information We Collect">
            <P>We collect the following types of information:</P>
            <Bullet text="Account information: full name, email address, and password (stored securely)" />
            <Bullet text="Academic profile: university, faculty, department, and level" />
            <Bullet text="Lecture recordings and transcriptions you create" />
            <Bullet text="Past questions and textbooks you upload" />
            <Bullet text="AI chat messages and conversation history" />
            <Bullet text="Study group messages and activity" />
            <Bullet text="Share codes you create or redeem" />
          </Section>

          <Section number="2" title="How We Use Your Information">
            <P>We use your information to:</P>
            <Bullet text="Provide and improve the Vectra platform" />
            <Bullet text="Personalize your experience based on your university and department" />
            <Bullet text="Process AI transcriptions of your lecture recordings" />
            <Bullet text="Power the AI study assistant chat feature" />
            <Bullet text="Enable collaboration through study groups and sharing" />
            <Bullet text="Review and moderate user-submitted content" />
            <Bullet text="Send important account and service notifications" />
          </Section>

          <Section number="3" title="AI Processing">
            <P>Vectra uses third-party AI services to provide features including:</P>
            <Bullet text="Lecture transcription (powered by OpenAI Whisper)" />
            <Bullet text="AI study assistant chat (powered by Anthropic Claude)" />
            <P>By using these features, your content (audio recordings and chat messages) may be processed by these third-party AI providers in accordance with their own privacy policies. We recommend not sharing sensitive personal information in AI chats.</P>
          </Section>

          <Section number="4" title="Data Storage & Security">
            <P>Your data is stored using Supabase (cloud database) and Cloudinary (file storage). We implement industry-standard security measures including:</P>
            <Bullet text="Encrypted data transmission (HTTPS)" />
            <Bullet text="Secure password hashing" />
            <Bullet text="Row-level security policies to ensure users can only access their own data" />
            <Bullet text="Token-based authentication with automatic expiry" />
          </Section>

          <Section number="5" title="Data Sharing">
            <P>We do not sell your personal information to third parties. Your data may be shared only in these circumstances:</P>
            <Bullet text="With third-party AI providers to power transcription and chat features (anonymized where possible)" />
            <Bullet text="With other Vectra users when you explicitly share content using share codes" />
            <Bullet text="With study group members when you join or create a group" />
            <Bullet text="When required by law or to protect the rights of users" />
          </Section>

          <Section number="6" title="Your Rights">
            <P>You have the right to:</P>
            <Bullet text="Access and update your personal information via your profile settings" />
            <Bullet text="Delete your account and all associated data at any time" />
            <Bullet text="Clear your AI chat history from within the chat screen" />
            <Bullet text="Request information about how your data is used" />
          </Section>

          <Section number="7" title="Data Retention">
            <P>We retain your data as long as your account is active. When you delete your account, all associated data is permanently removed, including recordings, uploads, chat history, and group memberships.</P>
          </Section>

          <Section number="8" title="Cookies & Local Storage">
            <P>Vectra uses browser local storage to maintain your session token. We do not use tracking cookies or third-party advertising cookies.</P>
          </Section>

          <Section number="9" title="Changes to This Policy">
            <P>We may update this Privacy Policy from time to time. Continued use of the platform after changes constitutes acceptance of the updated policy.</P>
          </Section>

          <Section number="10" title="Contact">
            <P>For privacy-related questions or data requests, contact us at:</P>
            <p className="text-primary font-semibold text-sm">legal@vectra.app</p>
          </Section>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          See also our <Link to="/legal/terms" className="text-primary hover:underline">Terms of Service</Link>
        </p>
      </div>
    </div>
  );
}
