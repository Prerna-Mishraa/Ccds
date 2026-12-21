import { useEffect } from 'react';
import PageHero from '../components/layout/PageHero';
import { siteContent } from '../data/content';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, Mail, Phone, MapPin, Cookie, Share2, UserCheck } from 'lucide-react';

const PrivacyPolicy = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Privacy Policy | Colorado Colonics';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div>
      {/* ── Page Hero ── */}
      <PageHero
        label="Legal & Data Protection"
        title="Privacy Policy"
        subtitle="How Colorado Colonics collects, uses, protects, and handles your personal, website, and health information."
        isGradient
      />

      {/* ── Main Content ── */}
      <section className="py-20 bg-[#F9FAF6] border-b border-[#E2EEEC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Effective Date & Intro */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4F9F8] border border-[#E2EEEC] text-xs font-bold text-[#38838A] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#B36C63]" />
              <span>Last Updated: December 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#050F2C]">
              Your Privacy Matters to Us
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              At Colorado Colonics and Detox Center (CCDC), we respect your privacy and are committed to protecting the personal, website usage, and health information you share with us. This Privacy Policy explains what data we collect through coloradocolonics.com, our contact and scheduling tools, and our in-person services, and how that data is used and protected.
            </p>
          </div>

          {/* Section 1: Information We Collect */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#38838A]">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050F2C]">1. Information We Collect</h3>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Depending on how you interact with our website and center, we may collect the following categories of information:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 bg-[#F9FAF6] p-4 rounded-2xl border border-[#E2EEEC]">
                <CheckCircle2 className="w-5 h-5 text-[#38838A] flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm font-medium">
                  <strong>Contact Form Submissions:</strong> When you submit an inquiry on our Contact page, we collect your name, phone number, email address, preferred contact method, inquiry subject, and message content.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-[#F9FAF6] p-4 rounded-2xl border border-[#E2EEEC]">
                <CheckCircle2 className="w-5 h-5 text-[#38838A] flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm font-medium">
                  <strong>Website Analytics & Technical Data:</strong> We use Google Analytics (via cookies and similar technologies) to collect aggregated information about how visitors use our site, such as pages viewed, time on site, referral source, browser and device type, and general location (city/region level).
                </span>
              </li>
              <li className="flex items-start gap-3 bg-[#F9FAF6] p-4 rounded-2xl border border-[#E2EEEC]">
                <CheckCircle2 className="w-5 h-5 text-[#38838A] flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm font-medium">
                  <strong>Personal Identifiers & Client Records:</strong> Name, email address, phone number, physical address, and emergency contact details provided when scheduling or visiting our center.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-[#F9FAF6] p-4 rounded-2xl border border-[#E2EEEC]">
                <CheckCircle2 className="w-5 h-5 text-[#38838A] flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm font-medium">
                  <strong>Health Intake Forms:</strong> Medical history, contraindication screenings, lifestyle habits, and practitioner notes required for safe colon hydrotherapy and wellness services.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-[#F9FAF6] p-4 rounded-2xl border border-[#E2EEEC]">
                <CheckCircle2 className="w-5 h-5 text-[#38838A] flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm font-medium">
                  <strong>Appointment & Payment Data:</strong> Scheduling history, membership status, billing address, and transaction records processed through third-party booking and payment platforms (such as Shamrok and Tersavia). We do not store full payment card numbers on this website.
                </span>
              </li>
            </ul>
          </div>

          {/* Section 2: How We Use Your Information */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#38838A]">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050F2C]">2. How We Use Your Information</h3>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We use the information we collect solely for legitimate service, communication, operational, and legal purposes:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#F9FAF6] border border-[#E2EEEC]">
                <h4 className="font-bold text-[#050F2C] text-sm mb-1">Responding to Inquiries</h4>
                <p className="text-slate-600 text-xs leading-relaxed">Answering questions submitted through our contact form, email, phone, or text using your preferred contact method.</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F9FAF6] border border-[#E2EEEC]">
                <h4 className="font-bold text-[#050F2C] text-sm mb-1">Clinical Safety</h4>
                <p className="text-slate-600 text-xs leading-relaxed">Evaluating medical eligibility and contraindications prior to colon hydrotherapy and related wellness sessions.</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F9FAF6] border border-[#E2EEEC]">
                <h4 className="font-bold text-[#050F2C] text-sm mb-1">Appointment & Membership Management</h4>
                <p className="text-slate-600 text-xs leading-relaxed">Sending booking confirmations, appointment reminders, membership billing updates, and follow-up care instructions.</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F9FAF6] border border-[#E2EEEC]">
                <h4 className="font-bold text-[#050F2C] text-sm mb-1">Website Improvement</h4>
                <p className="text-slate-600 text-xs leading-relaxed">Analyzing aggregate traffic trends via Google Analytics to improve site performance, navigation, and content.</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F9FAF6] border border-[#E2EEEC]">
                <h4 className="font-bold text-[#050F2C] text-sm mb-1">Educational & Academy Services</h4>
                <p className="text-slate-600 text-xs leading-relaxed">Responding to student inquiries and managing enrollment communications for Colonic Academy.</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F9FAF6] border border-[#E2EEEC]">
                <h4 className="font-bold text-[#050F2C] text-sm mb-1">Legal & Regulatory Compliance</h4>
                <p className="text-slate-600 text-xs leading-relaxed">Fulfilling local health department regulations, accounting standards, and legal obligations.</p>
              </div>
            </div>
          </div>

          {/* Section 3: Cookies & Analytics */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#38838A]">
                <Cookie className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050F2C]">3. Cookies & Analytics</h3>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Our website uses cookies set by Google Analytics (ID: G-J9YYGJ3E6S) to understand how visitors find and interact with our pages. You can control or disable cookies at any time through your browser settings, or opt out of Google Analytics tracking using the{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38838A] font-semibold underline hover:text-[#050F2C] transition-colors"
              >
                Google Analytics Opt-Out Browser Add-on
              </a>
              .
            </p>
          </div>

          {/* Section 4: Third-Party Service Providers */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#38838A]">
                <Share2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050F2C]">4. Third-Party Service Providers</h3>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We rely on trusted third-party tools to operate our website and business. When you interact with those features, data is processed under their respective privacy policies:
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="bg-[#F9FAF6] p-3.5 rounded-2xl border border-[#E2EEEC]">
                <strong>Web3Forms:</strong> Delivers inquiries submitted through our online Contact form to our inbox.
              </li>
              <li className="bg-[#F9FAF6] p-3.5 rounded-2xl border border-[#E2EEEC]">
                <strong>Google Analytics & Embedded Services:</strong> Measures site traffic and powers embedded content such as the Google Map on our Contact page.
              </li>
              <li className="bg-[#F9FAF6] p-3.5 rounded-2xl border border-[#E2EEEC]">
                <strong>Shamrok & Tersavia:</strong> Handles online appointment booking, client intake, and recurring membership billing outside this website.
              </li>
            </ul>
          </div>

          {/* Section 5: Data Security & Confidentiality */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#38838A]">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050F2C]">5. Data Security & Confidentiality</h3>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We use administrative, technical, and physical safeguards—including encrypted HTTPS connections across our website—to protect the information you share with us.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              We <strong>NEVER</strong> sell, rent, or trade your personal or health data to third-party advertisers. Information is only shared with HIPAA-compliant scheduling platforms, authorized service providers needed to fulfill your requests, or when required by law under valid legal process.
            </p>
          </div>

          {/* Section 6: Your Privacy Rights & Choices */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2EEEC] shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#38838A]">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050F2C]">6. Your Privacy Rights & Choices</h3>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              You may contact us at any time to request access to, correction of, or deletion of personal information we hold about you (subject to records we are required to retain for legal, clinical, or accounting purposes). We retain client and inquiry records only as long as necessary to provide services and meet legal obligations.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We may update this Privacy Policy periodically as our website or services change. Any updates will be posted on this page with an updated “Last Updated” date.
            </p>
          </div>

          {/* Contact Section */}
          <div className="bg-[#050F2C] rounded-3xl p-8 sm:p-10 text-white shadow-lg space-y-6">
            <h3 className="text-2xl font-bold font-display text-white">Questions About Your Privacy?</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              If you have any questions regarding this Privacy Policy or wish to request access, correction, or deletion of your data, please contact our team:
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-white/90 font-medium">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D98E84]" />
                <a href={siteContent.business.phoneLink} className="hover:text-[#D98E84] transition-colors">
                  {siteContent.business.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D98E84]" />
                <a href="mailto:info@ccdc.love" className="hover:text-[#D98E84] transition-colors">
                  info@ccdc.love
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D98E84]" />
                <span>{siteContent.business.address}</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
