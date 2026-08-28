import React, { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  User, 
  Briefcase, 
  Phone, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  ArrowRight,
  Database,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';
import { Language, translations } from '../lib/translations';

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  service: string;
  serviceLabel: string;
  phone?: string;
  message?: string;
  submittedAt: string;
}

interface ContactFormProps {
  lang: Language;
  theme: 'dark' | 'light';
  className?: string;
  id?: string;
  onLeadSubmitted?: (lead: LeadRecord) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  lang,
  theme,
  className = '',
  id = 'contact-inquiry',
  onLeadSubmitted
}) => {
  const t = translations[lang].contactForm;
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  // Form field state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    phone: '',
    message: ''
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    service: false
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    service: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  // Stored captured leads in component state
  const [capturedLeads, setCapturedLeads] = useState<LeadRecord[]>([]);
  const [lastSubmittedLead, setLastSubmittedLead] = useState<LeadRecord | null>(null);

  // Unique IDs for accessibility
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const serviceId = `${baseId}-service`;
  const phoneId = `${baseId}-phone`;
  const messageId = `${baseId}-message`;
  const statusId = `${baseId}-status`;
  const nameErrorId = `${baseId}-name-error`;
  const emailErrorId = `${baseId}-email-error`;
  const serviceErrorId = `${baseId}-service-error`;

  const serviceOptions = [
    { key: 'web', label: t.fields.service.options.web },
    { key: 'ads', label: t.fields.service.options.ads },
    { key: 'seo', label: t.fields.service.options.seo },
    { key: 'branding', label: t.fields.service.options.branding },
    { key: 'erp', label: t.fields.service.options.erp },
    { key: 'ai', label: t.fields.service.options.ai }
  ];

  // Validation logic
  const validateField = (field: 'name' | 'email' | 'service', value: string): string => {
    switch (field) {
      case 'name':
        if (!value.trim()) {
          return t.fields.name.error;
        }
        if (value.trim().length < 2) {
          return t.fields.name.error;
        }
        return '';
      case 'email':
        if (!value.trim()) {
          return t.fields.email.error;
        }
        // Standard accessible RFC-compliant email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) {
          return t.fields.email.error;
        }
        return '';
      case 'service':
        if (!value.trim()) {
          return t.fields.service.error;
        }
        return '';
      default:
        return '';
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (touched[field as keyof typeof touched]) {
      const errorMsg = validateField(field as 'name' | 'email' | 'service', value);
      setErrors(prev => ({ ...prev, [field]: errorMsg }));
    }
  };

  const handleBlur = (field: 'name' | 'email' | 'service') => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const errorMsg = validateField(field, formData[field]);
    setErrors(prev => ({ ...prev, [field]: errorMsg }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all required fields as touched
    setTouched({
      name: true,
      email: true,
      service: true
    });

    const nameErr = validateField('name', formData.name);
    const emailErr = validateField('email', formData.email);
    const serviceErr = validateField('service', formData.service);

    setErrors({
      name: nameErr,
      email: emailErr,
      service: serviceErr
    });

    if (nameErr || emailErr || serviceErr) {
      // Focus first error field for accessibility
      if (nameErr) document.getElementById(nameId)?.focus();
      else if (emailErr) document.getElementById(emailId)?.focus();
      else if (serviceErr) document.getElementById(serviceId)?.focus();
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable async lead capture workflow
    await new Promise(resolve => setTimeout(resolve, 600));

    const selectedOption = serviceOptions.find(o => o.key === formData.service);
    const newLead: LeadRecord = {
      id: `LEAD-${Date.now().toString(36).toUpperCase()}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      service: formData.service,
      serviceLabel: selectedOption ? selectedOption.label : formData.service,
      phone: formData.phone.trim() || undefined,
      message: formData.message.trim() || undefined,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Store in component state
    setCapturedLeads(prev => [newLead, ...prev]);
    setLastSubmittedLead(newLead);
    setIsSubmitting(false);
    setIsSuccess(true);

    if (onLeadSubmitted) {
      onLeadSubmitted(newLead);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      service: '',
      phone: '',
      message: ''
    });
    setTouched({
      name: false,
      email: false,
      service: false
    });
    setErrors({
      name: '',
      email: '',
      service: ''
    });
    setIsSuccess(false);
  };

  const handleCopyDetails = () => {
    if (!lastSubmittedLead) return;
    const text = `Lead ID: ${lastSubmittedLead.id}\nName: ${lastSubmittedLead.name}\nEmail: ${lastSubmittedLead.email}\nService: ${lastSubmittedLead.serviceLabel}\nPhone: ${lastSubmittedLead.phone || 'N/A'}\nMessage: ${lastSubmittedLead.message || 'N/A'}`;
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const selectedOption = serviceOptions.find(o => o.key === formData.service);

  return (
    <section 
      id={id} 
      className={`relative z-10 px-4 sm:px-6 py-16 lg:py-24 ${className}`}
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className={`service-card-immersive p-6 sm:p-10 lg:p-12 rounded-3xl relative overflow-hidden transition-all duration-300 ${
            isLight 
              ? 'bg-white/95 border-slate-200/90 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.06)]' 
              : 'bg-slate-950/80 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
          }`}
        >
          {/* Subtle Ambient Background Accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-immersive-indigo/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-immersive-emerald/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          {/* Section Header */}
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-4 bg-immersive-indigo/15 text-immersive-indigo border border-immersive-indigo/25 shadow-sm">
              <Sparkles size={13} className="text-immersive-indigo" />
              <span>{t.badge}</span>
            </div>
            
            <h2 
              id={`${baseId}-heading`}
              className={`text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              {t.title}
            </h2>

            <p className={`text-xs sm:text-sm leading-relaxed ${
              isLight ? 'text-slate-600' : 'text-immersive-slate'
            }`}>
              {t.subtitle}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!isSuccess ? (
              /* ACTIVE FORM STATE */
              <motion.form
                key="lead-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                noValidate
                aria-label={t.title}
                className="relative z-10 space-y-6 sm:space-y-8"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Full Name Input */}
                  <div>
                    <label 
                      htmlFor={nameId}
                      className={`flex items-center justify-between text-xs font-bold mb-2 ${
                        isLight ? 'text-slate-800' : 'text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <User size={14} className="text-immersive-indigo" />
                        <span>{t.fields.name.label}</span>
                        <span className="text-red-400" aria-hidden="true">*</span>
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id={nameId}
                        name="name"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        placeholder={t.fields.name.placeholder}
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? nameErrorId : undefined}
                        className={`w-full px-4 py-3 sm:py-3.5 rounded-xl text-sm font-medium border transition-all duration-200 outline-none ${
                          isLight 
                            ? 'bg-slate-50 text-slate-900 placeholder:text-slate-400 border-slate-300 focus:bg-white focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/20' 
                            : 'bg-slate-900/90 text-white placeholder:text-slate-500 border-white/10 focus:bg-slate-900 focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/30'
                        } ${errors.name ? '!border-red-500 !ring-red-500/20' : ''}`}
                      />
                    </div>
                    {errors.name && (
                      <p 
                        id={nameErrorId} 
                        role="alert"
                        className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1.5"
                      >
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label 
                      htmlFor={emailId}
                      className={`flex items-center justify-between text-xs font-bold mb-2 ${
                        isLight ? 'text-slate-800' : 'text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Mail size={14} className="text-immersive-indigo" />
                        <span>{t.fields.email.label}</span>
                        <span className="text-red-400" aria-hidden="true">*</span>
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id={emailId}
                        name="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        placeholder={t.fields.email.placeholder}
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? emailErrorId : undefined}
                        className={`w-full px-4 py-3 sm:py-3.5 rounded-xl text-sm font-medium border transition-all duration-200 outline-none ${
                          isLight 
                            ? 'bg-slate-50 text-slate-900 placeholder:text-slate-400 border-slate-300 focus:bg-white focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/20' 
                            : 'bg-slate-900/90 text-white placeholder:text-slate-500 border-white/10 focus:bg-slate-900 focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/30'
                        } ${errors.email ? '!border-red-500 !ring-red-500/20' : ''}`}
                      />
                    </div>
                    {errors.email && (
                      <p 
                        id={emailErrorId} 
                        role="alert"
                        className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1.5"
                      >
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Service of Interest (Interactive Accessible Selection Grid + Select Fallback) */}
                <fieldset className="space-y-3">
                  <legend className={`flex items-center justify-between text-xs font-bold mb-2 ${
                    isLight ? 'text-slate-800' : 'text-slate-200'
                  }`}>
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={14} className="text-immersive-indigo" />
                      <span>{t.fields.service.label}</span>
                      <span className="text-red-400" aria-hidden="true">*</span>
                    </span>
                  </legend>

                  <div 
                    role="radiogroup" 
                    aria-labelledby={serviceId}
                    aria-required="true"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? serviceErrorId : undefined}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
                  >
                    {serviceOptions.map((option) => {
                      const isSelected = formData.service === option.key;
                      return (
                        <button
                          key={option.key}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            handleChange('service', option.key);
                            setTouched(prev => ({ ...prev, service: true }));
                            setErrors(prev => ({ ...prev, service: '' }));
                          }}
                          className={`p-3 rounded-xl text-start text-xs font-semibold border transition-all duration-200 flex items-start gap-2.5 group relative outline-none focus-visible:ring-2 focus-visible:ring-immersive-indigo ${
                            isSelected
                              ? 'bg-immersive-indigo/15 border-immersive-indigo text-immersive-indigo shadow-sm'
                              : isLight
                                ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300'
                                : 'bg-slate-900/60 hover:bg-slate-900 text-slate-300 border-white/5 hover:border-white/20'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center mt-0.5 flex-shrink-0 transition-colors ${
                            isSelected 
                              ? 'border-immersive-indigo bg-immersive-indigo text-slate-950' 
                              : isLight ? 'border-slate-300' : 'border-slate-600'
                          }`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </div>
                          <span className="leading-snug">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.service && (
                    <p 
                      id={serviceErrorId} 
                      role="alert"
                      className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1.5"
                    >
                      <AlertCircle size={13} className="flex-shrink-0" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </fieldset>

                {/* Optional Phone & Message */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Phone Input */}
                  <div>
                    <label 
                      htmlFor={phoneId}
                      className={`flex items-center justify-between text-xs font-bold mb-2 ${
                        isLight ? 'text-slate-800' : 'text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Phone size={14} className="text-immersive-indigo" />
                        <span>{t.fields.phone.label}</span>
                      </span>
                      <span className={`text-[10px] font-normal ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {t.fields.phone.hint}
                      </span>
                    </label>
                    <input
                      type="tel"
                      id={phoneId}
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder={t.fields.phone.placeholder}
                      className={`w-full px-4 py-3 sm:py-3.5 rounded-xl text-sm font-medium border transition-all duration-200 outline-none ${
                        isLight 
                          ? 'bg-slate-50 text-slate-900 placeholder:text-slate-400 border-slate-300 focus:bg-white focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/20' 
                          : 'bg-slate-900/90 text-white placeholder:text-slate-500 border-white/10 focus:bg-slate-900 focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/30'
                      }`}
                    />
                  </div>

                  {/* Project Overview / Goals */}
                  <div>
                    <label 
                      htmlFor={messageId}
                      className={`flex items-center justify-between text-xs font-bold mb-2 ${
                        isLight ? 'text-slate-800' : 'text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <MessageSquare size={14} className="text-immersive-indigo" />
                        <span>{t.fields.message.label}</span>
                      </span>
                    </label>
                    <textarea
                      id={messageId}
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder={t.fields.message.placeholder}
                      className={`w-full px-4 py-2.5 sm:py-3 rounded-xl text-sm font-medium border transition-all duration-200 outline-none resize-none ${
                        isLight 
                          ? 'bg-slate-50 text-slate-900 placeholder:text-slate-400 border-slate-300 focus:bg-white focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/20' 
                          : 'bg-slate-900/90 text-white placeholder:text-slate-500 border-white/10 focus:bg-slate-900 focus:border-immersive-indigo focus:ring-2 focus:ring-immersive-indigo/30'
                      }`}
                    />
                  </div>
                </div>

                {/* Form Action Controls */}
                <div className="pt-4 border-t border-slate-200/40 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Clock size={14} className="text-immersive-emerald flex-shrink-0" />
                    <span>{t.responseTime}</span>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-immersive-indigo hover:brightness-110 active:scale-98 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(129,140,248,0.35)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw size={16} className="animate-spin" />
                          <span>{t.submitting}</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} className={isRtl ? 'rotate-180' : ''} />
                          <span>{t.submitBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Live Storage Indicator & Privacy Note */}
                <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 gap-2 pt-2">
                  <div className="flex items-center gap-1.5">
                    <Database size={12} className="text-immersive-indigo" />
                    <span>{t.savedStateBadge} ({capturedLeads.length} {isRtl ? 'طلبات مسجلة' : 'stored'})</span>
                  </div>
                  <p className="text-center sm:text-end text-[10px]">
                    {t.privacyNote}
                  </p>
                </div>
              </motion.form>
            ) : (
              /* SUCCESS CONFIRMATION STATE */
              <motion.div
                key="success-message"
                id={statusId}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 py-6 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 size={36} />
                </div>

                <div className="max-w-md mx-auto">
                  <h3 className={`text-2xl font-bold mb-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    {t.successTitle}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-immersive-slate'}`}>
                    {t.successMessage}
                  </p>
                </div>

                {/* Captured Lead Summary Card */}
                {lastSubmittedLead && (
                  <div className={`max-w-lg mx-auto p-5 rounded-2xl border text-start space-y-3 ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200 text-slate-800' 
                      : 'bg-slate-900/80 border-white/10 text-slate-200'
                  }`}>
                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/10 pb-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-immersive-indigo">
                        {t.capturedBadge}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-immersive-indigo/10 text-immersive-indigo border border-immersive-indigo/20">
                        {lastSubmittedLead.id}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">{t.fields.name.label}</span>
                        <span className="font-bold">{lastSubmittedLead.name}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">{t.fields.email.label}</span>
                        <span className="font-bold">{lastSubmittedLead.email}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">{t.fields.service.label}</span>
                        <span className="font-bold text-immersive-indigo">{lastSubmittedLead.serviceLabel}</span>
                      </div>
                      {lastSubmittedLead.phone && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">{t.fields.phone.label}</span>
                          <span className="font-medium">{lastSubmittedLead.phone}</span>
                        </div>
                      )}
                      {lastSubmittedLead.message && (
                        <div className="col-span-2">
                          <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase">{t.fields.message.label}</span>
                          <span className="italic text-[11px]">{lastSubmittedLead.message}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Secondary Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleReset}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                      isLight 
                        ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-sm' 
                        : 'bg-slate-900 hover:bg-slate-800 text-white border-white/10 shadow-inner'
                    }`}
                  >
                    <RefreshCw size={13} />
                    <span>{t.submitAnotherBtn}</span>
                  </button>

                  <button
                    onClick={handleCopyDetails}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                      isLight 
                        ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-sm' 
                        : 'bg-slate-900 hover:bg-slate-800 text-white border-white/10 shadow-inner'
                    }`}
                  >
                    {copiedId ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    <span>{copiedId ? (isRtl ? 'تم النسخ!' : 'Copied!') : (isRtl ? 'نسخ التفاصيل' : 'Copy Lead Details')}</span>
                  </button>

                  {/* Alternative Direct WhatsApp Sync */}
                  <a
                    href={`https://wa.me/96522902?text=${encodeURIComponent(
                      `Hello MarufEdge, I submitted lead inquiry (${lastSubmittedLead?.id || ''}):\nName: ${lastSubmittedLead?.name}\nEmail: ${lastSubmittedLead?.email}\nService: ${lastSubmittedLead?.serviceLabel}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-immersive-emerald text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:brightness-110 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  >
                    <Phone size={13} />
                    <span>{t.orContactWhatsapp}</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stored State Lead History Drawer (when leads exist) */}
          {capturedLeads.length > 0 && !isSuccess && (
            <div className={`mt-8 pt-6 border-t ${
              isLight ? 'border-slate-200 text-slate-600' : 'border-white/5 text-slate-400'
            }`}>
              <div className="flex items-center justify-between text-xs font-bold mb-3">
                <span className="flex items-center gap-1.5">
                  <Database size={13} className="text-immersive-indigo" />
                  <span>{isRtl ? 'الطلبات المسجلة في الذاكرة الحالية:' : 'Leads Captured In Component State:'}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-immersive-indigo/10 text-immersive-indigo font-mono">
                  {capturedLeads.length} {isRtl ? 'طلب' : 'records'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {capturedLeads.slice(0, 3).map((lead) => (
                  <div 
                    key={lead.id}
                    className={`text-[11px] px-3 py-1.5 rounded-lg border flex items-center gap-2 ${
                      isLight ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-slate-900 border-white/5 text-slate-300'
                    }`}
                  >
                    <span className="font-bold">{lead.name}</span>
                    <span className="opacity-40">•</span>
                    <span className="text-immersive-indigo">{lead.serviceLabel.split(' ')[0]}</span>
                    <span className="opacity-40">•</span>
                    <span className="text-[9px] font-mono text-slate-500">{lead.submittedAt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
