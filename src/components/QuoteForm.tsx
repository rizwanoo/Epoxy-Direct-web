import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Upload } from 'lucide-react';
import { BRAND_INFO } from '../data/epoxyData';

interface QuoteFormProps {
  defaultSpace?: 'Residential' | 'Commercial';
  defaultProjectType?: string;
  darkSurface?: boolean;
  heading?: string;
  subheading?: string;
  id?: string;
}

const PROJECT_TYPE_OPTIONS = [
  'Residential Epoxy Flooring',
  'Commercial Epoxy Flooring',
  'Marble-Effect Flooring',
  'Flake Flooring Systems',
  'Concrete Grinding',
  'Crack Filling',
  'Polished Concrete',
  'Other / Not Sure',
];

export const QuoteForm: React.FC<QuoteFormProps> = ({
  defaultSpace = 'Residential',
  defaultProjectType = 'Marble-Effect Flooring',
  darkSurface = false,
  heading = 'Request Your Flooring Quote',
  subheading = 'Share your concrete floor condition, desired finish, and Houston-area location. Enquiries route directly to Epoxy Direct.',
  id = 'quote-form',
}) => {
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cityZip, setCityZip] = useState('');
  const [spaceCategory, setSpaceCategory] = useState<'Residential' | 'Commercial'>(defaultSpace);
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [flooringFinish, setFlooringFinish] = useState('');
  const [approxArea, setApproxArea] = useState('');
  const [preferredContact, setPreferredContact] = useState('Phone Call / Text');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState<{
    referenceId: string;
    emailDelivered: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.token) {
          setCsrfToken(data.token);
        }
      })
      .catch(() => {
        // Handled cleanly on submit if token unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const inputClass = darkSurface ? 'editorial-input-dark' : 'editorial-input';
  const labelClass = `block text-xs font-semibold tracking-[0.09em] uppercase mb-1 ${
    darkSurface ? 'text-[#AEB9C6]' : 'text-[#344456]'
  }`;
  const selectOptionStyle = darkSurface ? 'bg-[#263443] text-white' : 'bg-white text-[#263443]';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []).slice(0, 4);
    setPhotos(selected);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setFieldErrors({});
    setResult(null);

    const localErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) localErrors.fullName = 'Please enter your name or business name.';
    if (phone.replace(/\D/g, '').length < 10) localErrors.phone = 'Please enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) localErrors.email = 'Please enter a valid email address.';
    if (cityZip.trim().length < 2) localErrors.cityZip = 'Please enter your city or ZIP code.';
    if (description.trim().length < 10) localErrors.description = 'Please describe your concrete surface or project goals.';

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const tRes = await fetch('/api/csrf-token');
        const tJson = await tRes.json();
        token = tJson.token;
        setCsrfToken(token);
      }

      const formData = new FormData();
      formData.append('_csrf', token);
      formData.append('website_url', honeypot);
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('cityZip', cityZip.trim());
      formData.append('spaceCategory', spaceCategory);
      formData.append('projectType', projectType);
      formData.append('flooringFinish', flooringFinish.trim());
      formData.append('approxArea', approxArea.trim());
      formData.append('preferredContact', preferredContact);
      formData.append('description', description.trim());
      photos.forEach((file) => formData.append('photos', file));

      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'x-csrf-token': token,
        },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data.error || 'Unable to submit enquiry. Please try again.');
        return;
      }

      setResult({
        referenceId: data.referenceId,
        emailDelivered: Boolean(data.emailDelivered),
        message: data.message,
      });
      setFullName('');
      setPhone('');
      setEmail('');
      setCityZip('');
      setFlooringFinish('');
      setApproxArea('');
      setDescription('');
      setPhotos([]);
    } catch {
      setServerError(
        `Network error reaching backend. You can call or text ${BRAND_INFO.primaryPhone} or email ${BRAND_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id={id} className="w-full">
      <div className="mb-10">
        <h2
          className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight ${
            darkSurface ? 'text-white' : 'text-[#263443]'
          }`}
        >
          {heading}
        </h2>
        <p
          className={`mt-3 text-base sm:text-lg max-w-2xl leading-relaxed ${
            darkSurface ? 'text-white/80' : 'text-[#344456]'
          }`}
        >
          {subheading}
        </p>
      </div>

      {result && (
        <div
          role="status"
          className={`mb-10 py-6 border-t border-b ${
            darkSurface ? 'border-[#55D9E8]/50 text-white' : 'border-[#2459DC]/30 text-[#263443]'
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className={`w-6 h-6 shrink-0 mt-0.5 ${
                darkSurface ? 'text-[#55D9E8]' : 'text-[#2459DC]'
              }`}
              aria-hidden="true"
            />
            <div>
              <p className="font-display font-bold text-xl">
                Enquiry Received &middot; Reference {result.referenceId}
              </p>
              <p className={`mt-1 text-sm sm:text-base ${darkSurface ? 'text-white/85' : 'text-[#344456]'}`}>
                {result.message}
              </p>
            </div>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-8 py-4 border-t border-b border-red-500/60 text-red-600 dark:text-red-300 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span className="text-sm font-medium">{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {/* Honeypot anti-spam trap */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          <div>
            <label htmlFor={`${id}-name`} className={labelClass}>
              Full Name or Business Name *
            </label>
            <input
              id={`${id}-name`}
              type="text"
              required
              placeholder="Your name or company"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={inputClass}
            />
            {fieldErrors.fullName && (
              <p className="mt-1.5 text-xs text-red-500 font-medium">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone Number *
            </label>
            <input
              id={`${id}-phone`}
              type="tel"
              required
              placeholder="(832) 555-0199"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs text-red-500 font-medium">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-email`} className={labelClass}>
              Email Address *
            </label>
            <input
              id={`${id}-email`}
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs text-red-500 font-medium">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-city`} className={labelClass}>
              City / ZIP Code *
            </label>
            <input
              id={`${id}-city`}
              type="text"
              required
              placeholder="Houston, TX · 77008"
              value={cityZip}
              onChange={(e) => setCityZip(e.target.value)}
              className={inputClass}
            />
            {fieldErrors.cityZip && (
              <p className="mt-1.5 text-xs text-red-500 font-medium">{fieldErrors.cityZip}</p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-space`} className={labelClass}>
              Residential or Commercial
            </label>
            <select
              id={`${id}-space`}
              value={spaceCategory}
              onChange={(e) => setSpaceCategory(e.target.value as 'Residential' | 'Commercial')}
              className={inputClass}
            >
              <option value="Residential" className={selectOptionStyle}>
                Residential Space
              </option>
              <option value="Commercial" className={selectOptionStyle}>
                Commercial Space
              </option>
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-type`} className={labelClass}>
              Project Type *
            </label>
            <select
              id={`${id}-type`}
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className={inputClass}
            >
              {PROJECT_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className={selectOptionStyle}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-finish`} className={labelClass}>
              Desired Flooring Finish / Colors
            </label>
            <input
              id={`${id}-finish`}
              type="text"
              placeholder="e.g., Cobalt & Silver Marble, Domino Flake, Polished"
              value={flooringFinish}
              onChange={(e) => setFlooringFinish(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor={`${id}-area`} className={labelClass}>
              Approximate Floor Area (sq ft)
            </label>
            <input
              id={`${id}-area`}
              type="text"
              placeholder="e.g., 450 sq ft garage or 2,400 sq ft suite"
              value={approxArea}
              onChange={(e) => setApproxArea(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          <div>
            <label htmlFor={`${id}-contact-method`} className={labelClass}>
              Preferred Contact Method
            </label>
            <select
              id={`${id}-contact-method`}
              value={preferredContact}
              onChange={(e) => setPreferredContact(e.target.value)}
              className={inputClass}
            >
              <option value="Phone Call / Text" className={selectOptionStyle}>
                Phone Call or Text Message
              </option>
              <option value="Phone Call" className={selectOptionStyle}>
                Phone Call Only
              </option>
              <option value="Text Message" className={selectOptionStyle}>
                Text Message Only
              </option>
              <option value="Email" className={selectOptionStyle}>
                Email
              </option>
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-photos`} className={labelClass}>
              Optional Concrete / Space Photographs (up to 4)
            </label>
            <label
              htmlFor={`${id}-photos`}
              className={`flex items-center gap-3 py-3 border-b cursor-pointer text-sm transition-colors ${
                darkSurface
                  ? 'border-white/30 text-white/80 hover:border-[#55D9E8]'
                  : 'border-[#263443]/25 text-[#344456] hover:border-[#2459DC]'
              }`}
            >
              <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {photos.length > 0
                  ? `${photos.length} photo${photos.length > 1 ? 's' : ''} attached (${photos.map((p) => p.name).join(', ')})`
                  : 'Attach concrete floor photos (JPG, PNG, WebP)'}
              </span>
              <input
                id={`${id}-photos`}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-description`} className={labelClass}>
            Project Description &amp; Concrete Condition *
          </label>
          <textarea
            id={`${id}-description`}
            rows={4}
            required
            placeholder="Tell us about your room, garage, or commercial space, any existing coatings or cracks, and your timeline..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${inputClass} resize-y`}
          />
          {fieldErrors.description && (
            <p className="mt-1.5 text-xs text-red-500 font-medium">{fieldErrors.description}</p>
          )}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <button
            type="submit"
            disabled={submitting}
            className={`cta-link text-base ${
              darkSurface
                ? 'text-[#55D9E8] hover:text-white'
                : 'text-[#2459DC] hover:text-[#10B8CE]'
            }`}
          >
            <span>{submitting ? 'SENDING ENQUIRY...' : 'SUBMIT FLOORING ENQUIRY'}</span>
            <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
          </button>

          <p className={`text-xs ${darkSurface ? 'text-white/65' : 'text-[#344456]/75'}`}>
            Direct destination: {BRAND_INFO.email} &middot; Or call {BRAND_INFO.primaryPhone}
          </p>
        </div>
      </form>
    </div>
  );
};
