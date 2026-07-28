import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'

const CONTACT_INFO = [
  {
    id: 'address',
    icon: MapPin,
    label: 'Address',
    value: 'Discipline of Electronics & Communication Engineering\nKhulna University, Khulna-9208, Bangladesh',
  },
  {
    id: 'phone',
    icon: Phone,
    label: 'Phone',
    value: '+880-41-7731832',
    href: 'tel:+880417731832',
  },
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    value: 'ece@ku.ac.bd',
    href: 'mailto:ece@ku.ac.bd',
  },
  {
    id: 'hours',
    icon: Clock,
    label: 'Office Hours',
    value: 'Sunday – Thursday\n9:00 AM – 4:00 PM (BST)',
  },
]

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = 'Name is required.'
  if (!fields.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!fields.subject.trim()) errors.subject = 'Subject is required.'
  if (!fields.message.trim()) errors.message = 'Message is required.'
  return errors
}

export default function Contact() {
  useMeta(
    'Contact',
    'Get in touch with the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  const [fields, setFields] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setSubmitting(true)
    // Simulate a network round-trip; replace with a real POST / email-service
    // call (e.g. EmailJS, Formspree, or your own backend endpoint) when ready.
    await new Promise((r) => setTimeout(r, 800))
    setSubmitting(false)
    setSubmitted(true)
    setFields(EMPTY_FORM)
  }

  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Get in Touch"
        subtitle="We'd love to hear from you — whether you have a question about admissions, research, or the ECE Discipline."
      />

      <section className="bg-white py-16 dark:bg-primary-950 sm:py-20">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">

          {/* Contact info + map */}
          <Reveal className="flex flex-col gap-8 lg:col-span-4">
            {/* Info cards */}
            <div className="flex flex-col gap-4">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-primary-900"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-teal/10 text-accent-teal">
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-neutral-400">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 whitespace-pre-line text-sm text-neutral-800 transition-colors hover:text-accent-teal dark:text-neutral-100"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 whitespace-pre-line text-sm text-neutral-800 dark:text-neutral-100">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Map placeholder — replace iframe src with a real Google Maps
                Embed URL (Maps → Share → Embed a map) when available. The
                placeholder is styled to look intentional rather than broken. */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10">
              <div className="flex h-56 items-center justify-center bg-neutral-100 dark:bg-primary-900">
                <div className="flex flex-col items-center gap-2 text-center text-neutral-400 dark:text-neutral-500">
                  <MapPin size={28} strokeWidth={1.5} />
                  <p className="text-sm font-medium">Khulna University</p>
                  <p className="text-xs">Khulna-9208, Bangladesh</p>
                  <a
                    href="https://maps.google.com/?q=Khulna+University"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 rounded-full bg-accent-teal/10 px-4 py-1.5 text-xs font-semibold text-accent-teal transition-colors hover:bg-accent-teal/20"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-primary-900 sm:p-10">
              <SectionHeading eyebrow="Send a Message" title="Contact Form" />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-8 flex flex-col items-center rounded-xl bg-accent-teal/10 py-12 text-center"
                  >
                    <CheckCircle size={40} className="text-accent-teal" strokeWidth={1.5} />
                    <h3 className="mt-4 font-display text-xl font-semibold text-neutral-900 dark:text-white">
                      Message Sent!
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
                      Thank you for reaching out. The ECE Discipline office will get back to you
                      within 1–2 business days.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm font-semibold text-accent-teal underline underline-offset-2"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
                  >
                    <Field
                      label="Full Name"
                      name="name"
                      type="text"
                      value={fields.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="Your full name"
                      required
                    />
                    <Field
                      label="Email Address"
                      name="email"
                      type="email"
                      value={fields.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="you@example.com"
                      required
                    />
                    <Field
                      label="Subject"
                      name="subject"
                      type="text"
                      value={fields.subject}
                      onChange={handleChange}
                      error={errors.subject}
                      placeholder="What is your message about?"
                      required
                      className="sm:col-span-2"
                    />
                    <Field
                      label="Message"
                      name="message"
                      type="textarea"
                      value={fields.message}
                      onChange={handleChange}
                      error={errors.message}
                      placeholder="Write your message here..."
                      required
                      rows={5}
                      className="sm:col-span-2"
                    />

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-full bg-primary-900 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60 dark:bg-accent-teal dark:hover:bg-accent-teal/80"
                      >
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

// Private sub-component — only used inside this file
function Field({ label, name, type, value, onChange, error, required, className = '', rows, placeholder }) {
  const base =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal dark:bg-primary-950 dark:text-white dark:placeholder:text-neutral-500'
  const borderClass = error
    ? 'border-red-400 dark:border-red-500'
    : 'border-neutral-200 dark:border-white/15 hover:border-neutral-300 dark:hover:border-white/25'

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {label}
        {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows ?? 4}
          placeholder={placeholder}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={[base, borderClass, 'resize-none'].join(' ')}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={[base, borderClass].join(' ')}
        />
      )}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}
