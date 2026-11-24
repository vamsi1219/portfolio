import React, { useState } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const MAX_NAME = 80;
const MAX_SUBJECT = 120;
const MAX_MESSAGE = 1000;
const MIN_MESSAGE = 10;

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameTrimmed = form.fullName.trim();
    const emailTrimmed = form.email.trim();
    const subjectTrimmed = form.subject.trim();
    const messageTrimmed = form.message.trim();

    if (!nameTrimmed) {
      nextErrors.fullName = 'Full name is required.';
    } else if (nameTrimmed.length > MAX_NAME) {
      nextErrors.fullName = `Full name must be ${MAX_NAME} characters or fewer.`;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!subjectTrimmed) {
      nextErrors.subject = 'Subject is required.';
    } else if (subjectTrimmed.length > MAX_SUBJECT) {
      nextErrors.subject = `Subject must be ${MAX_SUBJECT} characters or fewer.`;
    }

    if (!messageTrimmed) {
      nextErrors.message = 'Message is required.';
    } else if (messageTrimmed.length < MIN_MESSAGE) {
      nextErrors.message = `Message must be at least ${MIN_MESSAGE} characters.`;
    } else if (messageTrimmed.length > MAX_MESSAGE) {
      nextErrors.message = `Message must be ${MAX_MESSAGE} characters or fewer.`;
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(
    form.subject.trim()
  )}&body=${encodeURIComponent(
    `From: ${form.fullName.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
  )}`;

  const handleCopyMessage = async () => {
    const text = `Name: ${form.fullName}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[#273244]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Together"
          subtitle="I'm always interested in discussing exciting projects, software development opportunities and innovative ideas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 space-y-5">
              <h3 className="text-lg font-bold text-[#F9FAFB]">
                Contact Channels
              </h3>

              {/* Email */}
              <div className="flex items-start gap-4 rounded-xl border border-[#273244] bg-[#0B0F19] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#A3E635]/10 text-[#A3E635]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase text-[#9CA3AF]">Email</p>
                  {profileData.contact.isEmailConfigured ? (
                    <a
                      href={`mailto:${profileData.contact.email}`}
                      className="mt-0.5 block text-sm font-medium text-[#F9FAFB] hover:text-[#A3E635] truncate"
                    >
                      {profileData.contact.email}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium text-[#D1D5DB]">
                      {profileData.contact.email}{' '}
                      <span className="text-xs text-[#8B5CF6]">(Editable)</span>
                    </p>
                  )}
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-start gap-4 rounded-xl border border-[#273244] bg-[#0B0F19] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/10 text-[#C4B5FD]">
                  <FaGithub className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase text-[#9CA3AF]">GitHub</p>
                  {profileData.contact.githubUrl ? (
                    <a
                      href={profileData.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F9FAFB] hover:text-[#A3E635]"
                    >
                      <span>{profileData.contact.githubUrl}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-[#9CA3AF]">
                      Configurable in <code className="text-[#A3E635]">src/data/profile.ts</code>
                    </p>
                  )}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-4 rounded-xl border border-[#273244] bg-[#0B0F19] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                  <FaLinkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase text-[#9CA3AF]">LinkedIn</p>
                  {profileData.contact.linkedinUrl ? (
                    <a
                      href={profileData.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F9FAFB] hover:text-[#A3E635]"
                    >
                      <span>{profileData.contact.linkedinUrl}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-[#9CA3AF]">
                      Configurable in <code className="text-[#A3E635]">src/data/profile.ts</code>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-mono uppercase tracking-wider text-[#D1D5DB] mb-2"
                  >
                    Full Name <span className="text-[#A3E635]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    maxLength={MAX_NAME}
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none focus:ring-2 transition-colors ${
                      errors.fullName
                        ? 'border-[#EF4444] focus:ring-[#EF4444]/40'
                        : 'border-[#273244] focus:border-[#A3E635] focus:ring-[#A3E635]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#D1D5DB] mb-2"
                  >
                    Email Address <span className="text-[#A3E635]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? 'border-[#EF4444] focus:ring-[#EF4444]/40'
                        : 'border-[#273244] focus:border-[#A3E635] focus:ring-[#A3E635]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-wider text-[#D1D5DB]"
                  >
                    Subject <span className="text-[#A3E635]">*</span>
                  </label>
                  <span className="text-[11px] font-mono text-[#6B7280]">
                    {form.subject.length}/{MAX_SUBJECT}
                  </span>
                </div>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  maxLength={MAX_SUBJECT}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, project discussion, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none focus:ring-2 transition-colors ${
                    errors.subject
                      ? 'border-[#EF4444] focus:ring-[#EF4444]/40'
                      : 'border-[#273244] focus:border-[#A3E635] focus:ring-[#A3E635]/20'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#D1D5DB]"
                  >
                    Message <span className="text-[#A3E635]">*</span>
                  </label>
                  <span className="text-[11px] font-mono text-[#6B7280]">
                    {form.message.length}/{MAX_MESSAGE}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={MAX_MESSAGE}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about the role, project, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none focus:ring-2 transition-colors resize-y ${
                    errors.message
                      ? 'border-[#EF4444] focus:ring-[#EF4444]/40'
                      : 'border-[#273244] focus:border-[#A3E635] focus:ring-[#A3E635]/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F87171]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Frontend-only Validation Success Feedback */}
              {submitted && (
                <div
                  role="status"
                  className="rounded-xl border border-[#A3E635]/40 bg-[#A3E635]/10 p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-[#F9FAFB]">
                    <CheckCircle2 className="h-5 w-5 text-[#A3E635] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#A3E635]">
                        Message validated and ready to send
                      </p>
                      <p className="mt-1 text-xs text-[#D1D5DB]">
                        This is a frontend-only portfolio (no backend mail server). Use
                        your email client or copy the message below to send it directly.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pl-7">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#A3E635] px-3.5 py-2 text-xs font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#273244] bg-[#0B0F19] px-3.5 py-2 text-xs font-medium text-[#F9FAFB] hover:border-[#A3E635]/50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#A3E635]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-xs text-[#9CA3AF]">
                  Frontend-validated form with direct <code className="text-[#A3E635]">mailto:</code> support.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-3 text-sm font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-all active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  <span>Prepare Message</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
