import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';

interface ContactProps {
  prefilledProperty?: string;
}

interface InquiryFormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  spaceRequirement: string;
  propertyReference: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INQUIRY_TYPES = [
  'Leasing Inquiry — 1803 N San Fernando Rd',
  'General Industrial Space Requirement',
  'Current Tenant Operations & Maintenance',
  'Brokerage & Commercial Inquiry',
] as const;

const SPACE_REQUIREMENTS = [
  'Not specified',
  'Under 10,000 sq. ft.',
  '10,000 – 25,000 sq. ft.',
  '25,000 – 50,000 sq. ft.',
  '50,000+ sq. ft.',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+().\-\s]{7,20}$/;

const INITIAL_FORM_STATE: InquiryFormData = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  inquiryType: INQUIRY_TYPES[0],
  spaceRequirement: SPACE_REQUIREMENTS[0],
  propertyReference: '',
  message: '',
};

const Contact: React.FC<ContactProps> = ({ prefilledProperty }) => {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    data: InquiryFormData;
    referenceId: string;
    mailtoHref: string;
    recipientLabel: string;
  } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!prefilledProperty) return;
    setSubmittedRecord(null);
    setFormData((prev) => ({
      ...prev,
      inquiryType: prefilledProperty.includes('1803')
        ? INQUIRY_TYPES[0]
        : INQUIRY_TYPES[1],
      propertyReference: prefilledProperty,
    }));
  }, [prefilledProperty]);

  const validate = (data: InquiryFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter a valid business email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }

    if (data.phone.trim() && !PHONE_PATTERN.test(data.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number (digits, spaces, or dashes).';
    }

    if (data.message.trim().length < 10) {
      nextErrors.message =
        'Please include a brief overview of your space or inquiry requirements (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof InquiryFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildInquirySummary = (data: InquiryFormData, referenceId: string) => {
    const lines = [
      `Reference: ${referenceId}`,
      `Inquiry Type: ${data.inquiryType}`,
      data.propertyReference ? `Property Reference: ${data.propertyReference}` : null,
      `Name: ${data.fullName.trim()}`,
      data.company.trim() ? `Company: ${data.company.trim()}` : null,
      `Email: ${data.email.trim()}`,
      data.phone.trim() ? `Phone: ${data.phone.trim()}` : null,
      data.spaceRequirement !== 'Not specified'
        ? `Estimated Space Requirement: ${data.spaceRequirement}`
        : null,
      '',
      'Details:',
      data.message.trim(),
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const referenceId = `TLC-${String(Date.now()).slice(-6)}`;
    const isOperations =
      formData.inquiryType === 'Current Tenant Operations & Maintenance';
    const recipient = isOperations ? 'whunter@lipco.us' : 'info@lipco.us';
    const ccParam = isOperations ? '&cc=blippey@lipco.us' : '';
    const subject = encodeURIComponent(
      `${formData.inquiryType} — ${formData.company.trim() || formData.fullName.trim()}`
    );
    const body = encodeURIComponent(buildInquirySummary(formData, referenceId));
    const mailtoHref = `mailto:${recipient}?subject=${subject}${ccParam}&body=${body}`;

    setSubmittedRecord({
      data: { ...formData },
      referenceId,
      mailtoHref,
      recipientLabel: recipient,
    });
    setCopiedSummary(false);
    setErrors({});
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) return;
    try {
      const summary = buildInquirySummary(
        submittedRecord.data,
        submittedRecord.referenceId
      );
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setCopiedSummary(false);
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Corporate Headquarters & Direct Contacts */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0F4C81] mb-3">
              Leasing &amp; Corporate Inquiries
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight mb-5">
              Connect With The Lippey Company
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-10">
              Let us put more than seven decades of Southern California industrial real estate experience to work for your business. Reach out directly or submit your space requirements.
            </p>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              <div className="p-6 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#0F4C81] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    Corporate Office
                  </p>
                  <address className="not-italic text-sm font-medium text-[#0B192C] leading-relaxed">
                    The Lippey Company
                    <br />
                    9660 Cozycroft Ave
                    <br />
                    Chatsworth, CA 91311
                  </address>
                </div>
              </div>

              <div className="p-6 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#0F4C81] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    Direct Telephone
                  </p>
                  <a
                    href="tel:747-202-3500"
                    className="text-base font-semibold text-[#0B192C] hover:text-[#0F4C81] transition-colors tabular-nums"
                  >
                    747-202-3500
                  </a>
                  <p className="text-xs text-slate-500 mt-1">
                    Monday – Friday · Greater Los Angeles &amp; San Fernando Valley
                  </p>
                </div>
              </div>

              <div className="p-6 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#0F4C81] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-3 w-full">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">
                      Leasing &amp; General Inquiries
                    </p>
                    <a
                      href="mailto:info@lipco.us"
                      className="text-sm font-semibold text-[#0F4C81] hover:text-[#0A375E] transition-colors"
                    >
                      info@lipco.us
                    </a>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">
                      Operations &amp; Tenant Maintenance (Bill Hunter)
                    </p>
                    <a
                      href="mailto:whunter@lipco.us?cc=blippey@lipco.us"
                      className="text-sm font-semibold text-[#0F4C81] hover:text-[#0A375E] transition-colors"
                    >
                      whunter@lipco.us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Corporate Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div role="status" aria-live="polite" className="py-4">
                <div className="flex items-start gap-3.5 mb-6">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-mono text-slate-500 tabular-nums mb-1">
                      Inquiry Prepared · Ref {submittedRecord.referenceId}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                      Your Inquiry Is Ready to Send
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Thank you, <span className="font-semibold text-slate-900">{submittedRecord.data.fullName}</span>. Your structured inquiry for{' '}
                  <span className="font-semibold text-slate-900">{submittedRecord.recipientLabel}</span> has been formatted below. Launch your email client to transmit directly or copy the summary for your records.
                </p>

                <dl className="border-t border-b border-slate-200 divide-y divide-slate-200 mb-8 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Inquiry Type</dt>
                    <dd className="text-slate-900 font-medium text-right">
                      {submittedRecord.data.inquiryType}
                    </dd>
                  </div>
                  {submittedRecord.data.propertyReference && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Property Reference</dt>
                      <dd className="text-slate-900 font-medium text-right">
                        {submittedRecord.data.propertyReference}
                      </dd>
                    </div>
                  )}
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Contact Email</dt>
                    <dd className="text-slate-900 font-medium text-right">
                      {submittedRecord.data.email}
                    </dd>
                  </div>
                  {submittedRecord.data.spaceRequirement !== 'Not specified' && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Space Requirement</dt>
                      <dd className="text-slate-900 font-medium text-right tabular-nums">
                        {submittedRecord.data.spaceRequirement}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submittedRecord.mailtoHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#0F4C81] hover:bg-[#0A375E] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email ({submittedRecord.recipientLabel})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0B192C] border border-slate-300 text-sm font-semibold px-5 py-3 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                    <span>{copiedSummary ? 'Summary Copied' : 'Copy Summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 transition-colors whitespace-nowrap"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-8">
                  <h3 className="font-serif text-2xl font-semibold text-[#0B192C] mb-1.5">
                    Property &amp; Leasing Inquiry
                  </h3>
                  <p className="text-sm text-slate-500">
                    Fields marked with an asterisk (*) are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-name' : undefined}
                      placeholder="Jordan Ramirez"
                      className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder="Pacific Logistics Group"
                      className="w-full rounded-md border border-slate-300 focus:border-[#0F4C81] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@company.com"
                      className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Telephone
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="(818) 555-0190"
                      className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="inquiry-type"
                      value={formData.inquiryType}
                      onChange={(e) => handleFieldChange('inquiryType', e.target.value)}
                      className="w-full rounded-md border border-slate-300 focus:border-[#0F4C81] px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors"
                    >
                      {INQUIRY_TYPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-space"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Estimated Square Footage
                    </label>
                    <select
                      id="inquiry-space"
                      value={formData.spaceRequirement}
                      onChange={(e) =>
                        handleFieldChange('spaceRequirement', e.target.value)
                      }
                      className="w-full rounded-md border border-slate-300 focus:border-[#0F4C81] px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors"
                    >
                      {SPACE_REQUIREMENTS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {formData.propertyReference && (
                  <div className="mb-5">
                    <label
                      htmlFor="inquiry-reference"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Selected Property Reference
                    </label>
                    <input
                      id="inquiry-reference"
                      type="text"
                      value={formData.propertyReference}
                      onChange={(e) =>
                        handleFieldChange('propertyReference', e.target.value)
                      }
                      className="w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800"
                    />
                  </div>
                )}

                <div className="mb-6">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Requirements &amp; Timeline *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Share your operational use, preferred occupancy timeline, or questions regarding 1803 N San Fernando Rd..."
                    className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white transition-colors resize-y ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#0F4C81] hover:bg-[#0A375E] text-white text-sm font-semibold px-7 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Leasing Inquiry</span>
                  </button>
                  <p className="text-xs text-slate-500">
                    Or call our Chatsworth office directly at{' '}
                    <a
                      href="tel:747-202-3500"
                      className="font-semibold text-slate-700 hover:text-[#0F4C81] tabular-nums"
                    >
                      747-202-3500
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
