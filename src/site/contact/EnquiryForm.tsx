import { useRef, useState, type ChangeEvent, type FormEvent, type ReactElement } from 'react';
import { details, fields } from './content';
import type { Enquiry } from './sendEnquiry';

type Values = Omit<Enquiry, 'visit' | 'estimate'>;
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* The same four fields and the same required rules as the old page (name, email and message required,
   email must be an email, phone optional), now with errors written out in words (TextField). */
function validate(v: Values, messageOptional: boolean): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = fields.name.missing;
  if (!v.email.trim()) e.email = fields.email.missing;
  else if (!EMAIL.test(v.email.trim())) e.email = fields.email.invalid;
  if (!messageOptional && !v.message.trim()) e.message = fields.message.missing;
  return e;
}

interface Props {
  hasVisit: boolean;
  /* set when /pricing handed over an estimate: the estimate says what the visit is for */
  messageLabel?: string;
  initial: Values;
  /* keeps the parent's draft current, so typed text survives going back to change the day */
  onDraft: (v: Values) => void;
  onSubmit: (v: Values) => void;
}

export default function EnquiryForm({ hasVisit, messageLabel, initial, onDraft, onSubmit }: Props) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as keyof Values;
    const value = e.target.value;
    setValues((v) => {
      const next = { ...v, [name]: value };
      onDraft(next);
      return next;
    });
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values, !!messageLabel);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Values)[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    });
  };

  const field = (
    name: keyof Values,
    input: (p: { id: string; name: string; value: string; onChange: typeof change; 'aria-invalid'?: true; 'aria-describedby'?: string }) => ReactElement,
  ) => {
    const id = `ct-${name}`, err = errors[name];
    return (
      <div className={`g-field${err ? ' invalid' : ''}`}>
        <label htmlFor={id}>{name === 'message' && messageLabel ? messageLabel : fields[name].label}</label>
        {input({
          id,
          name,
          value: values[name],
          onChange: change,
          ...(err ? { 'aria-invalid': true as const, 'aria-describedby': `${id}-msg` } : {}),
        })}
        {err && (
          <span className="msg" id={`${id}-msg`}>
            {err}
          </span>
        )}
      </div>
    );
  };

  return (
    <form className="ct-form" onSubmit={submit} noValidate ref={form}>
      {field('name', (p) => <input {...p} type="text" autoComplete="name" placeholder={fields.name.placeholder} />)}
      {field('email', (p) => (
        <input {...p} type="email" inputMode="email" autoComplete="email" placeholder={fields.email.placeholder} />
      ))}
      {field('phone', (p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder={fields.phone.placeholder} />)}
      {field('message', (p) => <textarea {...p} rows={5} placeholder={fields.message.placeholder} />)}
      <div>
        <button className="g-btn" type="submit">
          <i />
          {hasVisit ? details.sendVisit : details.sendMessage}
        </button>
      </div>
    </form>
  );
}
