import { Link } from 'react-router-dom';
import { FiArrowLeft, FiAlertTriangle } from 'react-icons/fi';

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

export default function Terms() {
  return (
    <div className="min-h-screen bg-neutral-light">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link to="/" className="p-2 rounded-xl bg-white border border-gray-200 hover:border-primary/30 transition-colors text-gray-500 hover:text-primary">
            <FiArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Terms of Service</h1>
            <p className="text-sm text-gray-400 mt-0.5">Last updated: March 2026</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <Section number="1" title="Acceptance of Terms">
            <P>By accessing or using Vectra, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any of these terms, you are prohibited from using or accessing this application.</P>
          </Section>

          <Section number="2" title="Content Ownership">
            <div className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4 mb-4">
              <FiAlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-700 mb-1">Important Notice</p>
                <p className="text-sm text-amber-600">Vectra does not claim ownership of any educational content.</p>
              </div>
            </div>
            <P>Copyright and intellectual property rights remain with:</P>
            <Bullet text="Original educational institutions" />
            <Bullet text="Content creators and lecturers" />
            <Bullet text="Users who upload original materials" />
            <Bullet text="Publishers of textbooks and reference materials" />
            <P>Vectra provides a platform for educational access only. We do not own, sell, or distribute copyrighted examination materials.</P>
          </Section>

          <Section number="3" title="User Responsibilities">
            <P>As a user of Vectra, you agree to:</P>
            <Bullet text="Use the platform for legitimate educational purposes only" />
            <Bullet text="Not share your account credentials with others" />
            <Bullet text="Not redistribute or sell content from the platform" />
            <Bullet text="Respect the intellectual property rights of content creators" />
            <Bullet text="Report any copyright violations you encounter" />
          </Section>

          <Section number="4" title="User-Generated Content & Uploads">
            <P>When you upload content to Vectra (lecture recordings, past questions, textbooks, notes, etc.):</P>
            <Bullet text="You retain ownership of your original content" />
            <Bullet text="You grant Vectra a license to store, display, and process your content" />
            <Bullet text="You confirm you have the right to share any uploaded content" />
            <Bullet text="You can delete your content at any time from your account" />
            <Bullet text="Uploaded past questions are reviewed by admins before being made public" />
          </Section>

          <Section number="5" title="Lecture Recordings">
            <P>Vectra allows you to record lectures and generate AI transcriptions. By using this feature:</P>
            <Bullet text="You are responsible for obtaining consent from lecturers and others present before recording" />
            <Bullet text="Recordings are stored securely and associated with your account" />
            <Bullet text="AI-generated transcriptions may contain errors and should be reviewed" />
            <Bullet text="You can share recordings with other Vectra users using share codes" />
            <Bullet text="Deleting your account permanently removes all your recordings" />
          </Section>

          <Section number="6" title="AI Assistant">
            <P>Vectra includes an AI-powered study assistant. By using the AI chat feature:</P>
            <Bullet text="AI responses are generated automatically and may not always be accurate" />
            <Bullet text="Do not rely solely on AI responses for examinations or critical academic work" />
            <Bullet text="Your chat messages may be processed by third-party AI providers" />
            <Bullet text="Do not share sensitive personal information in AI chats" />
            <Bullet text="You can delete your chat history at any time from within the chat screen" />
          </Section>

          <Section number="7" title="Study Groups">
            <P>The Study Groups feature lets you collaborate with other students. When using Study Groups:</P>
            <Bullet text="You are responsible for the messages you send in group chats" />
            <Bullet text="Group creators can manage membership and delete the group" />
            <Bullet text="Do not share offensive, misleading, or harmful content in groups" />
            <Bullet text="Invite codes should be shared responsibly" />
            <Bullet text="Vectra may remove groups or messages that violate these terms" />
          </Section>

          <Section number="8" title="Prohibited Activities">
            <P>The following activities are strictly prohibited:</P>
            <Bullet text="Uploading copyrighted content without permission" />
            <Bullet text="Using the platform for commercial purposes without authorization" />
            <Bullet text="Attempting to hack, reverse engineer, or exploit the platform" />
            <Bullet text="Sharing content that violates academic integrity policies" />
            <Bullet text="Harassing other users or posting offensive content in groups or chats" />
            <Bullet text="Creating fake accounts or impersonating other users" />
          </Section>

          <Section number="9" title="Account & Data Deletion">
            <P>You may delete your account at any time from Settings. Account deletion is permanent and will remove:</P>
            <Bullet text="Your profile and all personal information" />
            <Bullet text="All lecture recordings and transcriptions" />
            <Bullet text="Your uploaded past questions and textbooks" />
            <Bullet text="Your AI chat history" />
            <Bullet text="Your study group memberships and messages" />
            <P>Vectra also reserves the right to suspend or terminate accounts that violate these terms.</P>
          </Section>

          <Section number="10" title="Privacy">
            <P>Your use of Vectra is also governed by our <Link to="/legal/privacy" className="text-primary hover:underline font-medium">Privacy Policy</Link>, which explains how we collect, use, and protect your personal data.</P>
          </Section>

          <Section number="11" title="Disclaimer">
            <P>Vectra is provided "as is" without warranties of any kind. We do not guarantee the accuracy, completeness, or reliability of any content on the platform. AI-generated content should be independently verified before use in academic work.</P>
          </Section>

          <Section number="12" title="Changes to Terms">
            <P>We may update these Terms of Service from time to time. Continued use of the platform after changes constitutes acceptance of the new terms.</P>
          </Section>

          <Section number="13" title="Contact">
            <P>For questions about these Terms of Service, contact us at:</P>
            <p className="text-primary font-semibold text-sm">legal@vectra.app</p>
          </Section>
        </div>
      </div>
    </div>
  );
}
