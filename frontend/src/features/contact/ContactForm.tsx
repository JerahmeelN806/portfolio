import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronDown, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useAnimation } from '../../components/animations/preferences';
import { MagneticButton } from '../../components/ui/Primitives';
import { profile } from '../../data/profile';
import { createContactEmail } from '../../services/portfolio';

const projectTypes = ['Website', 'Web application', 'Collaboration', 'Job opportunity', 'Something else'];
const draftSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100, 'Use 100 characters or fewer.'),
  email: z.email('Enter a valid email address.'),
  projectType: z.string().refine((value) => projectTypes.includes(value), 'Choose a project type.'),
  subject: z.string().trim().min(3, 'Enter a short subject.').max(120, 'Use 120 characters or fewer.'),
  message: z.string().trim().min(10, 'Write at least 10 characters.').max(2000, 'Use 2,000 characters or fewer.'),
});
type Draft = z.infer<typeof draftSchema>;

export function ContactForm({ projectType = '', subject = '' }: { projectType?: string; subject?: string } = {}) {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<Draft>({
    resolver: zodResolver(draftSchema),
    defaultValues: { projectType, subject },
  });
  const { enabled } = useAnimation();
  const [opened, setOpened] = useState(false);
  const values = watch();
  const validDraft = draftSchema.safeParse(values);
  const emailHref = validDraft.success ? createContactEmail(profile.email, validDraft.data) : `mailto:${profile.email}`;

  const input = (name: 'name' | 'email' | 'subject', label: string, placeholder: string, autoComplete?: string) => <label htmlFor={name}>
    <span>{label} <sup aria-hidden="true">*</sup></span>
    <input id={name} type={name === 'email' ? 'email' : 'text'} autoComplete={autoComplete} placeholder={placeholder} required
      aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)} />
    {error(name)}
  </label>;
  const error = (name: keyof Draft) => <AnimatePresence initial={false}>
    {errors[name] && <motion.span id={`${name}-error`} className="field-error" role="alert"
      initial={enabled ? { y: -4, opacity: 0 } : false} animate={{ y: 0, opacity: 1 }}
      exit={enabled ? { opacity: 0 } : undefined}>{errors[name].message}</motion.span>}
  </AnimatePresence>;

  return <form noValidate className="contact-form glass" onSubmit={handleSubmit((draft) => {
    setOpened(true);
    window.location.href = createContactEmail(profile.email, draft);
  })}>
    <div className="contact-fields">
      {input('name', 'Full Name', 'Your name', 'name')}
      {input('email', 'Email Address', 'you@example.com', 'email')}
      <label htmlFor="projectType"><span>Project Type <sup aria-hidden="true">*</sup></span>
        <span className="select-wrap"><select id="projectType" required
          aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? 'projectType-error' : undefined} {...register('projectType')}>
          <option value="" disabled>Select a project type</option>
          {projectTypes.map((type) => <option key={type}>{type}</option>)}
        </select><ChevronDown size={17} aria-hidden="true" /></span>
        {error('projectType')}
      </label>
      {input('subject', 'Subject', 'What’s this about?')}
      <label htmlFor="message"><span>Message <sup aria-hidden="true">*</sup></span>
        <textarea id="message" rows={4} placeholder="Tell me about your project, idea, or opportunity…" required
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />
        {error('message')}
      </label>
    </div>
    <MagneticButton type="submit" variant="primary" className="send-draft">Open Email Draft</MagneticButton>
    <p className="contact-note">Direct form submission is unavailable. This opens your email app with the draft filled in.</p>
    {opened && <p className="email-feedback" role="status">If your email app didn’t open, <a href={emailHref}><Mail size={14} /> try the email link</a>.</p>}
  </form>;
}
