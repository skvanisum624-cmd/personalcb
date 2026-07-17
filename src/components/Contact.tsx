





import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  CheckCircle2Icon,
  Loader2Icon,
  GithubIcon,
  LinkedinIcon,
  FacebookIcon } from
'lucide-react';
import { Section } from './Section';
import { CONTACT } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter your email.';else
    if (!EMAIL_RE.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.message.trim()) next.message = 'Please enter a message.';else
    if (form.message.trim().length < 10)
    next.message = 'Message should be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
  {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 1200);
  };

  const socials = [
  { key: 'github', icon: GithubIcon, label: 'GitHub', href: CONTACT.socials.github },
  { key: 'linkedin', icon: LinkedinIcon, label: 'LinkedIn', href: CONTACT.socials.linkedin },
  { key: 'facebook', icon: FacebookIcon, label: 'Facebook', href: CONTACT.socials.facebook }].
  filter((s) => s.href);

  const infoCards = [
  { icon: MailIcon, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: PhoneIcon, label: 'Phone', value: CONTACT.phone },
  { icon: MapPinIcon, label: 'Location', value: CONTACT.location }];


  const inputBase =
  'w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-secondary placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary dark:bg-slate-800 dark:text-white dark:placeholder-slate-500';

  return (
    <Section
      id="contact"
      title="Get In Touch"
      eyebrow="Contact"
      className="bg-[#F8FAFC] dark:bg-secondary">
      
      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="space-y-4">
          
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Have an opportunity or want to connect? Feel free to reach out using the
            form or the details below.
          </p>
          <ul className="space-y-3">
            {infoCards.map(({ icon: Icon, label, value, href }) =>
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800/60">
              
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20 dark:text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {label}
                  </p>
                  {href ?
                <a
                  href={href}
                  className="text-sm font-semibold text-secondary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-white dark:hover:text-accent">
                  
                      {value}
                    </a> :

                <p className="text-sm font-semibold text-secondary dark:text-white">
                      {value}
                    </p>
                }
                </div>
              </li>
            )}
          </ul>

          {socials.length > 0 &&
          <div className="flex gap-3 pt-2">
              {socials.map(({ key, icon: Icon, label, href }) =>
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:text-accent">
              
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
            )}
            </div>
          }
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          
          {status === 'success' ?
          <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle2Icon
              className="h-14 w-14 text-green-500"
              aria-hidden="true" />
            
              <h3 className="mt-4 text-xl font-bold text-secondary dark:text-white">
                Message sent!
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Thank you for reaching out. I'll get back to you soon.
              </p>
              <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-6 rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-700 dark:text-white dark:hover:text-accent">
              
                Send another message
              </button>
            </div> :

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-secondary dark:text-slate-200">
                
                  Name
                </label>
                <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`${inputBase} ${
                errors.name ?
                'border-red-400 focus:ring-red-400' :
                'border-slate-300 dark:border-slate-700'}`
                }
                placeholder="Your name" />
              
                {errors.name &&
              <p id="name-error" className="mt-1 text-xs text-red-500">
                    {errors.name}
                  </p>
              }
              </div>

              <div>
                <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-secondary dark:text-slate-200">
                
                  Email
                </label>
                <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`${inputBase} ${
                errors.email ?
                'border-red-400 focus:ring-red-400' :
                'border-slate-300 dark:border-slate-700'}`
                }
                placeholder="you@example.com" />
              
                {errors.email &&
              <p id="email-error" className="mt-1 text-xs text-red-500">
                    {errors.email}
                  </p>
              }
              </div>

              <div>
                <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-secondary dark:text-slate-200">
                
                  Message
                </label>
                <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${inputBase} resize-none ${
                errors.message ?
                'border-red-400 focus:ring-red-400' :
                'border-slate-300 dark:border-slate-700'}`
                }
                placeholder="How can I help you?" />
              
                {errors.message &&
              <p id="message-error" className="mt-1 text-xs text-red-500">
                    {errors.message}
                  </p>
              }
              </div>

              <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:focus-visible:ring-offset-secondary">
              
                {status === 'submitting' ?
              <>
                    <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </> :

              'Send Message'
              }
              </button>
            </form>
          }
        </motion.div>
      </div>
    </Section>);

}