import { useRef, useState, type FormEvent } from 'react';
import { SITE_META } from '../../data/navigation';
import { SERVICE_PRACTICES } from '../../data/services';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { PlaceholderNotice } from '../ui/PlaceholderNotice';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './DiscoverySection.module.css';

interface DiscoverySectionProps {
  selectedTrack: string;
  onTrackChange: (trackId: string) => void;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  timeline: string;
  brief: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

interface SubmittedBrief extends FormState {
  trackId: string;
  trackLabel: string;
}

const TIMELINES = [
  'Immediate (within 2 weeks)',
  'Next 30–60 days',
  'Quarterly planning / architecture audit',
];

export function DiscoverySection({ selectedTrack, onTrackChange }: DiscoverySectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    timeline: TIMELINES[0],
    brief: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<SubmittedBrief | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const briefRef = useRef<HTMLTextAreaElement | null>(null);

  const activeConfirmation =
    submittedBrief && submittedBrief.trackId === selectedTrack ? submittedBrief : null;

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' || field === 'email' || field === 'brief') {
      const errorKey: keyof FormErrors = field;
      setErrors((prev) => (prev[errorKey] ? { ...prev, [errorKey]: undefined } : prev));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.contactEmailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Enter your name so we know who to address.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid work email address.';
    }
    if (form.brief.trim().length < 20) {
      nextErrors.brief =
        'Share at least a short technical summary (20+ characters) of what you are building.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (validationErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (validationErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (validationErrors.brief) {
      briefRef.current?.focus();
      return;
    }

    const activePractice = SERVICE_PRACTICES.find((p) => p.id === selectedTrack);
    setSubmittedBrief({
      ...form,
      trackId: selectedTrack,
      trackLabel: activePractice ? `${activePractice.code} — ${activePractice.title}` : selectedTrack,
    });
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setForm({
      name: '',
      email: '',
      company: '',
      timeline: TIMELINES[0],
      brief: '',
    });
    setErrors({});
  };

  return (
    <section id="discovery" className={styles.section} aria-labelledby="discovery-heading">
      <Container>
        <Reveal>
          <div className={styles.grid}>
            {/* Left Split Column — Reference Contact Rail */}
            <div className={styles.infoCol}>
              <div className={styles.availabilityPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>Open for Technical Scoping</span>
              </div>

              <SectionHeader
                headingId="discovery-heading"
                index="06"
                eyebrow="Technical Discovery"
                title="Bring a concrete problem. Leave with a clear technical plan."
                lead="Tell us what you are building, rebuilding, or stabilizing. Your first conversation is directly with engineering leadership—not a scripted sales deck."
                tone="dark"
                align="left"
              />

              <div className={styles.expectBlock}>
                <h3 className={styles.infoHeading}>What happens next</h3>
                <ol className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepCode}>01</span>
                    <div>
                      <p className={styles.stepTitle}>Async brief review</p>
                      <p className={styles.stepBody}>
                        We read your constraints, target stack, and goals before getting on a call.
                      </p>
                    </div>
                  </li>
                  <li className={styles.stepItem}>
                    <span className={styles.stepCode}>02</span>
                    <div>
                      <p className={styles.stepTitle}>45-minute technical scoping session</p>
                      <p className={styles.stepBody}>
                        We walk through domain complexity, integration edges, and build risks.
                      </p>
                    </div>
                  </li>
                  <li className={styles.stepItem}>
                    <span className={styles.stepCode}>03</span>
                    <div>
                      <p className={styles.stepTitle}>Written architecture &amp; milestone proposal</p>
                      <p className={styles.stepBody}>
                        Clear phases, deliverables, team allocation, and realistic timelines.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className={styles.directBlock}>
                <div>
                  <h3 className={styles.infoHeading}>Direct Engineering Contact</h3>
                  <p className={styles.directNote}>
                    Prefer email or sending an existing RFC directly?
                  </p>
                  <PlaceholderNotice label={SITE_META.contactEmailPlaceholder} tone="dark" />
                </div>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                  aria-label="Copy contact email placeholder"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Right Split Column — Rounded Scoping Form Card */}
            <div className={styles.formCol}>
              {activeConfirmation ? (
                <div className={styles.confirmation} role="status" aria-live="polite">
                  <span className={styles.confirmTag}>SCOPE BRIEF CAPTURED (CLIENT-SIDE PREVIEW)</span>
                  <h3 className={styles.confirmTitle}>Technical brief formatted and validated.</h3>
                  <p className={styles.confirmLead}>
                    Connect your production form endpoint or mail handler in{' '}
                    <code>DiscoverySection.tsx</code> to route submissions directly to{' '}
                    <code>{SITE_META.contactEmailPlaceholder}</code>.
                  </p>

                  <dl className={styles.summaryList}>
                    <div>
                      <dt>Contact</dt>
                      <dd>
                        {activeConfirmation.name} ({activeConfirmation.email})
                        {activeConfirmation.company ? ` — ${activeConfirmation.company}` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt>Practice Track</dt>
                      <dd>{activeConfirmation.trackLabel}</dd>
                    </div>
                    <div>
                      <dt>Target Window</dt>
                      <dd>{activeConfirmation.timeline}</dd>
                    </div>
                    <div>
                      <dt>Technical Summary</dt>
                      <dd>{activeConfirmation.brief}</dd>
                    </div>
                  </dl>

                  <Button variant="inverse" size="md" withArrow onClick={handleReset}>
                    Edit or start another brief
                  </Button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <fieldset className={styles.trackFieldset}>
                    <legend className={styles.label}>01 // Primary Engineering Track</legend>
                    <div className={styles.trackGrid}>
                      {SERVICE_PRACTICES.map((practice) => {
                        const active = selectedTrack === practice.id;
                        return (
                          <button
                            key={practice.id}
                            type="button"
                            aria-pressed={active}
                            className={`${styles.trackOption} ${active ? styles.trackOptionActive : ''}`.trim()}
                            onClick={() => onTrackChange(practice.id)}
                          >
                            <span className={styles.trackOptCode}>{practice.code}</span>
                            <span className={styles.trackOptLabel}>{practice.shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className={styles.inputRow}>
                    <div className={styles.field}>
                      <label htmlFor="scope-name" className={styles.label}>
                        Your Name *
                      </label>
                      <input
                        ref={nameRef}
                        id="scope-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'scope-name-error' : undefined}
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`.trim()}
                        placeholder="Alex Rivera"
                      />
                      {errors.name && (
                        <span id="scope-name-error" className={styles.errorText} role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="scope-email" className={styles.label}>
                        Work Email *
                      </label>
                      <input
                        ref={emailRef}
                        id="scope-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'scope-email-error' : undefined}
                        className={`${styles.input} ${errors.email ? styles.inputError : ''}`.trim()}
                        placeholder="alex@company.com"
                      />
                      {errors.email && (
                        <span id="scope-email-error" className={styles.errorText} role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.field}>
                      <label htmlFor="scope-company" className={styles.label}>
                        Organization (Optional)
                      </label>
                      <input
                        id="scope-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        className={styles.input}
                        placeholder="Company or team name"
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="scope-timeline" className={styles.label}>
                        Target Start Window
                      </label>
                      <select
                        id="scope-timeline"
                        name="timeline"
                        value={form.timeline}
                        onChange={(e) => updateField('timeline', e.target.value)}
                        className={styles.select}
                      >
                        {TIMELINES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="scope-brief" className={styles.label}>
                      Technical Context &amp; Constraints *
                    </label>
                    <textarea
                      ref={briefRef}
                      id="scope-brief"
                      name="brief"
                      rows={4}
                      required
                      value={form.brief}
                      onChange={(e) => updateField('brief', e.target.value)}
                      aria-invalid={Boolean(errors.brief)}
                      aria-describedby={errors.brief ? 'scope-brief-error' : undefined}
                      className={`${styles.textarea} ${errors.brief ? styles.inputError : ''}`.trim()}
                      placeholder="Outline the system you need built, existing stack constraints, or target release milestones."
                    />
                    {errors.brief && (
                      <span id="scope-brief-error" className={styles.errorText} role="alert">
                        {errors.brief}
                      </span>
                    )}
                  </div>

                  <div className={styles.submitRow}>
                    <Button type="submit" variant="inverse" size="lg" withArrow>
                      Submit Technical Brief
                    </Button>
                    <p className={styles.privacyNote}>
                      No newsletter lists. Used solely to review your scope request.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
