import React from 'react';
import { TabType } from '../types';

interface LegalPagesProps {
  page: 'privacy' | 'terms' | 'about' | 'contact';
  onNavigate: (tab: TabType) => void;
}

const CONTACT_EMAIL = 'alissaosq@gmail.com';
const SITE_URL = 'https://ai-colour-analysis.vercel.app';
const LAST_UPDATED = 'November 27, 2026';

export const LegalPages: React.FC<LegalPagesProps> = ({ page, onNavigate }) => {
  return (
    <main className="w-full max-w-4xl mx-auto px-6 py-10 pb-24 md:pb-14">
      {/* Breadcrumb / Back Navigation */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#630ed4] hover:text-[#5209b5] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Home
        </button>

        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {(['privacy', 'terms', 'about', 'contact'] as const).map((tabKey) => {
            const labels: Record<typeof tabKey, string> = {
              privacy: 'Privacy Policy',
              terms: 'Terms of Service',
              about: 'About',
              contact: 'Contact',
            };
            const isActive = page === tabKey;
            return (
              <a
                key={tabKey}
                href={`/${tabKey}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tabKey);
                }}
                className={`px-3 py-1.5 rounded-full border transition-colors ${
                  isActive
                    ? 'bg-[#7c3aed] text-white border-[#7c3aed]'
                    : 'bg-white text-[#4a4455] border-[#ede0ff] hover:border-[#7c3aed] hover:text-[#630ed4]'
                }`}
              >
                {labels[tabKey]}
              </a>
            );
          })}
        </div>
      </div>

      <article className="bg-white rounded-3xl border border-[#ede0ff] shadow-xs p-6 sm:p-10 text-[#111c2d] space-y-6 leading-relaxed">
        {page === 'privacy' && (
          <>
            <header className="border-b border-[#f0f3ff] pb-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#111c2d] mb-2">
                Privacy Policy
              </h1>
              <p className="text-sm text-[#4a4455]">
                Effective Date: {LAST_UPDATED} &bull; Website:{' '}
                <a href={SITE_URL} className="text-[#630ed4] underline">
                  {SITE_URL}
                </a>
              </p>
            </header>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">1. Overview</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                HueAI (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates the AI Colour Analysis web application at{' '}
                <span className="font-semibold text-[#111c2d]">{SITE_URL}</span>. This Privacy Policy explains how information is handled when you visit our website, use our 12-season personal colour analysis tool, interact with community comments, or view advertisements served on our pages.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">2. Photo &amp; Camera Data Privacy</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                When you upload a selfie or use your device camera in the AI Colour Analysis tool, your image is processed strictly to generate your seasonal palette result:
              </p>
              <ul className="list-disc pl-6 text-sm sm:text-base text-[#4a4455] space-y-1.5">
                <li>
                  <strong>Client-Side Processing:</strong> On-device TensorFlow.js and Teachable Machine inference runs locally in your browser without transmitting your photo to external third-party storage.
                </li>
                <li>
                  <strong>No Permanent Photo Storage:</strong> We do not maintain a database of user portraits, sell facial imagery, or retain uploaded selfies after your session ends.
                </li>
                <li>
                  <strong>Camera Permissions:</strong> Live camera access is only requested when you explicitly initiate a camera capture and can be revoked at any time in your browser settings.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">3. Google AdSense &amp; Advertising Cookies</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                We use Google AdSense (Publisher ID: <code className="text-xs bg-[#f0f3ff] px-1.5 py-0.5 rounded">pub-9139024555749139</code>) to display advertisements and keep HueAI free to use.
              </p>
              <ul className="list-disc pl-6 text-sm sm:text-base text-[#4a4455] space-y-1.5">
                <li>
                  Third-party vendors, including <strong>Google</strong>, use cookies to serve ads based on a user&rsquo;s prior visits to this website or other websites on the Internet.
                </li>
                <li>
                  Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to HueAI and/or other sites on the Internet.
                </li>
                <li>
                  Users may opt out of personalized advertising by visiting{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#630ed4] underline"
                  >
                    Google Ads Settings
                  </a>
                  . Alternatively, you can opt out of a third-party vendor&rsquo;s use of cookies for personalized advertising by visiting{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#630ed4] underline"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">4. Analytics &amp; Third-Party Services</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                To improve performance, usability, and community engagement, HueAI integrates the following third-party services, each governed by its own privacy policy:
              </p>
              <ul className="list-disc pl-6 text-sm sm:text-base text-[#4a4455] space-y-1.5">
                <li>
                  <strong>Microsoft Clarity:</strong> Collects anonymized usage metrics, page interactions, and technical diagnostics to help us improve site reliability and user experience. Learn more in the{' '}
                  <a
                    href="https://privacy.microsoft.com/privacystatement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#630ed4] underline"
                  >
                    Microsoft Privacy Statement
                  </a>
                  .
                </li>
                <li>
                  <strong>Disqus Comments:</strong> Powers the optional community discussion thread. Any comment or account data submitted in Disqus is subject to the{' '}
                  <a
                    href="https://help.disqus.com/en/articles/1717103-disqus-privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#630ed4] underline"
                  >
                    Disqus Privacy Policy
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">5. Managing Cookies &amp; Your Rights</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                You can disable or delete cookies through your browser settings at any time. Depending on your jurisdiction (such as the EEA, UK, or California), you may have rights to access, delete, or restrict processing of personal data and to withdraw consent for non-essential cookies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">6. Children&rsquo;s Privacy</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                HueAI is intended for a general audience and is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">7. Contact Us</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                If you have any questions about this Privacy Policy, advertising practices, or data handling, please contact us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#630ed4] font-semibold underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </>
        )}

        {page === 'terms' && (
          <>
            <header className="border-b border-[#f0f3ff] pb-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#111c2d] mb-2">
                Terms of Service
              </h1>
              <p className="text-sm text-[#4a4455]">Last Updated: {LAST_UPDATED}</p>
            </header>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">1. Acceptance of Terms</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                By accessing or using HueAI ({SITE_URL}), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please discontinue use of the website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">2. Informational &amp; Styling Purpose</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                HueAI provides automated 12-season personal colour analysis, digital drapes, and wardrobe/makeup suggestions for informational and personal styling purposes only. Results depend on lighting, camera white balance, and photo quality, and are not professional medical, dermatological, or commercial advice.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">3. Acceptable Use</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                You agree to upload only photographs that you own or have permission to analyze, and not to attempt automated scraping, abuse of backend endpoints, or interference with advertisements or site infrastructure.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">4. Limitation of Liability</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                HueAI is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. To the fullest extent permitted by law, HueAI shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-[#111c2d]">5. Contact</h2>
              <p className="text-sm sm:text-base text-[#4a4455]">
                Questions regarding these terms may be sent to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#630ed4] font-semibold underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </>
        )}

        {page === 'about' && (
          <>
            <header className="border-b border-[#f0f3ff] pb-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#111c2d] mb-2">
                About HueAI
              </h1>
              <p className="text-sm text-[#4a4455]">
                Free 12-Season AI Personal Colour Analysis &amp; Virtual Draping
              </p>
            </header>

            <section className="space-y-3">
              <p className="text-sm sm:text-base text-[#4a4455]">
                HueAI was built to make professional 12-season colour theory accessible to everyone—without expensive in-person studio consultations. Using machine learning classification trained around skin undertone, value, and chroma contrast, HueAI maps your natural features to one of 12 seasonal archetypes across Spring, Summer, Autumn, and Winter.
              </p>
              <p className="text-sm sm:text-base text-[#4a4455]">
                Each report includes tailored clothing colour swatches, shades to avoid, makeup shade pairings, outfit inspiration, virtual colour drapes, and a downloadable PDF style card.
              </p>
            </section>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('aitool')}
                className="px-6 py-3 rounded-full bg-[#630ed4] text-white font-bold text-sm hover:bg-[#5209b5] transition-colors cursor-pointer"
              >
                Try the Free Colour Analysis Tool
              </button>
            </div>
          </>
        )}

        {page === 'contact' && (
          <>
            <header className="border-b border-[#f0f3ff] pb-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#111c2d] mb-2">
                Contact HueAI
              </h1>
              <p className="text-sm text-[#4a4455]">
                Questions, feedback, privacy requests, or partnership inquiries
              </p>
            </header>

            <section className="space-y-4">
              <p className="text-sm sm:text-base text-[#4a4455]">
                We welcome feedback on colour analysis accuracy, feature suggestions, copyright/privacy inquiries, and advertising support requests.
              </p>

              <div className="p-5 rounded-2xl bg-[#f9f9ff] border border-[#ede0ff] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#630ed4] mb-1">
                    Publisher &amp; Support Email
                  </div>
                  <div className="text-base font-bold text-[#111c2d]">{CONTACT_EMAIL}</div>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=HueAI%20Inquiry`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#630ed4] text-white font-bold text-sm hover:bg-[#5209b5] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                  Send Email
                </a>
              </div>
            </section>
          </>
        )}
      </article>
    </main>
  );
};
