import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { CONTACT_SERVICES, PORTFOLIO_PROFILE } from '../data/portfolio';
import {
  hasEmailJsConfig,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';

interface ContactFormProps {
  selectedService?: string;
}

type SubmissionStatus = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm({ selectedService }: ContactFormProps) {
  const prefersReducedMotion = useReducedMotion();

  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    service: selectedService || '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  useEffect(() => {
    if (selectedService && CONTACT_SERVICES.includes(selectedService)) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => (prev.service ? { ...prev, service: undefined } : prev));
    }
  }, [selectedService]);

  useEffect(() => {
    if (status !== 'success') return;
    const timer = window.setTimeout(() => {
      setStatus('idle');
      setFeedbackMessage('');
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setFeedbackMessage('');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as
      | string
      | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as
      | string
      | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as
      | string
      | undefined;

    if (!hasEmailJsConfig({ serviceId, templateId, publicKey })) {
      setStatus('error');
      setFeedbackMessage(
        `Direct form delivery is not configured yet. Please add your EmailJS environment variables (see README.md) or email me directly at ${PORTFOLIO_PROFILE.email}.`
      );
      return;
    }

    setStatus('sending');
    setErrors({});
    setFeedbackMessage('');

    try {
      const response = await emailjs.send(
        serviceId!,
        templateId!,
        {
          from_name: values.fullName.trim(),
          from_email: values.email.trim(),
          reply_to: values.email.trim(),
          service: values.service,
          message: values.message.trim(),
          to_email: PORTFOLIO_PROFILE.email,
        },
        { publicKey: publicKey! }
      );

      if (response.status >= 200 && response.status < 300) {
        setStatus('success');
        setFeedbackMessage(
          'Your message has been sent successfully. I will get back to you shortly.'
        );
        setValues({
          fullName: '',
          email: '',
          service: selectedService || '',
          message: '',
        });
      } else {
        setStatus('error');
        setFeedbackMessage(
          `Unable to send message right now. Please try again or email ${PORTFOLIO_PROFILE.email}.`
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        `Message delivery failed. Please try again or contact me directly at ${PORTFOLIO_PROFILE.email}.`
      );
    }
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#111827] placeholder-[#64748B]/75 transition-colors duration-150 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 sm:mt-2 sm:px-4 sm:py-3 sm:text-sm dark:bg-[#18181B] dark:text-white dark:placeholder-[#A1A1AA]/60 dark:focus:border-[#3B82F6] dark:focus:bg-[#0A0A0A] dark:focus:ring-[#3B82F6]/20';

  return (
    <motion.form
      id="contact-form"
      noValidate
      onSubmit={handleSubmit}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs sm:p-8 dark:border-[#27272A] dark:bg-[#111111] dark:shadow-none"
    >
      <div className="space-y-4 sm:space-y-5">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-xs font-medium text-[#111827] sm:text-sm dark:text-white"
          >
            Name
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={`${inputBaseClass} ${
              errors.fullName
                ? 'border-red-500 dark:border-red-500'
                : 'border-[#E5E7EB] dark:border-[#27272A]'
            }`}
          />
          {errors.fullName && (
            <p
              id="error-fullName"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-[#111827] sm:text-sm dark:text-white"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            placeholder="your@email.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBaseClass} ${
              errors.email
                ? 'border-red-500 dark:border-red-500'
                : 'border-[#E5E7EB] dark:border-[#27272A]'
            }`}
          />
          {errors.email && (
            <p
              id="error-email"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-medium text-[#111827] sm:text-sm dark:text-white"
          >
            Service
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => handleFieldChange('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'error-service' : undefined}
            className={`mt-1.5 block w-full rounded-xl border bg-[#F4F4F5] px-3.5 py-2.5 text-xs transition-colors duration-150 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 sm:mt-2 sm:px-4 sm:py-3 sm:text-sm dark:bg-[#18181B] dark:focus:border-[#3B82F6] dark:focus:bg-[#0A0A0A] dark:focus:ring-[#3B82F6]/20 ${
              values.service === ''
                ? 'text-[#64748B]/75 dark:text-[#A1A1AA]/60'
                : 'text-[#111827] dark:text-white'
            } ${
              errors.service
                ? 'border-red-500 dark:border-red-500'
                : 'border-[#E5E7EB] dark:border-[#27272A]'
            }`}
          >
            <option
              value=""
              className="bg-white text-[#64748B] dark:bg-[#18181B] dark:text-[#A1A1AA]"
            >
              Select a service
            </option>
            {CONTACT_SERVICES.map((service) => (
              <option
                key={service}
                value={service}
                className="bg-white text-[#111827] dark:bg-[#18181B] dark:text-white"
              >
                {service}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id="error-service"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium text-[#111827] sm:text-sm dark:text-white"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            placeholder="Tell me about your project..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            className={`${inputBaseClass} resize-y ${
              errors.message
                ? 'border-red-500 dark:border-red-500'
                : 'border-[#E5E7EB] dark:border-[#27272A]'
            }`}
          />
          {errors.message && (
            <p
              id="error-message"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {status === 'success' && feedbackMessage && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <p>{feedbackMessage}</p>
        </div>
      )}

      {status === 'error' && feedbackMessage && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <p>{feedbackMessage}</p>
        </div>
      )}

      <div className="mt-5 flex justify-start sm:mt-6">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-65 sm:min-h-[46px] sm:px-6 sm:py-3 sm:text-sm dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </motion.form>
  );
}
