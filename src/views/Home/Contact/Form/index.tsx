import { useTranslation } from 'next-i18next';
import { ChangeEvent, FocusEvent, FormEvent, useState } from 'react';

import Input from '@components/Input';

import { Form } from './styles';

type Field = 'name' | 'email' | 'message';
type FormFields = Record<Field, string>;
type FormErrors = Partial<Record<Field, string>>;

const initialValues: FormFields = {
  name: '',
  email: '',
  message: '',
};

const initialTouched: Record<Field, boolean> = {
  name: false,
  email: false,
  message: false,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// FormSubmit's AJAX endpoint answers with JSON ({ success, message }), so a
// failure (for example an unconfirmed address) shows up as an error here.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/luanpanno@gmail.com';

const maxLength = { name: 100, email: 254, message: 5000 };

const ContactForm = () => {
  const { t } = useTranslation('common');
  const [values, setValues] = useState<FormFields>(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const getErrors = (currentValues: FormFields): FormErrors => {
    const errors: FormErrors = {};

    if (!currentValues.name.trim()) {
      errors.name = t('validationNameRequired');
    }

    if (!currentValues.email.trim()) {
      errors.email = t('validationEmailRequired');
    } else if (!emailPattern.test(currentValues.email.trim())) {
      errors.email = t('validationEmailFormat');
    }

    if (!currentValues.message.trim()) {
      errors.message = t('validationMessageRequired');
    }

    return errors;
  };

  const errors = getErrors(values);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
    }
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = event.target;

    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true,
    }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    // Bots fill every field, people never see this one. Pretend it worked.
    const honeypot = new FormData(event.currentTarget).get('_honey');

    if (honeypot) {
      setValues({ ...initialValues });
      setSubmitStatus('success');
      return;
    }

    const nextErrors = getErrors(values);

    if (Object.keys(nextErrors).length > 0) {
      setTouched({
        name: true,
        email: true,
        message: true,
      });
      setSubmitStatus('idle');
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formData = new FormData();

      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('message', values.message.trim());
      formData.append('_subject', 'New message from luanpanno.dev');
      formData.append('_template', 'table');

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = (await response.json()) as { success?: string | boolean };

      if (!response.ok || String(result.success) !== 'true') {
        throw new Error('Unable to submit the contact form');
      }

      setValues({ ...initialValues });
      setTouched({ ...initialTouched });
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (field: Field) => (touched[field] ? errors[field] : '');

  return (
    <Form
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-heading"
      aria-busy={isSubmitting}
      noValidate
    >
      <div>
        <h3 id="contact-form-heading">{t('contactFormTitle')}</h3>
        <p className="hint">{t('contactFormP')}</p>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-honey">Leave this field empty</label>
        <input
          id="contact-honey"
          name="_honey"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="row">
        <Input
          name="name"
          label={t('contactFormNameLabel')}
          placeholder={t('contactFormNamePlaceholder')}
          autoComplete="name"
          required
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={maxLength.name}
          errorMessage={getFieldError('name')}
        />
        <Input
          name="email"
          type="email"
          label={t('contactFormEmailLabel')}
          placeholder={t('contactFormEmailPlaceholder')}
          autoComplete="email"
          required
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={maxLength.email}
          errorMessage={getFieldError('email')}
        />
      </div>
      <Input
        type="textarea"
        name="message"
        label={t('contactFormMessageLabel')}
        placeholder={t('contactFormMessagePlaceholder')}
        required
        value={values.message}
        onChange={handleChange}
        onBlur={handleBlur}
        maxLength={maxLength.message}
        errorMessage={getFieldError('message')}
      />
      <div className="actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? t('sending') : t('contactFormSubmit')}
        </button>
        <p className={`status ${submitStatus}`} role="status">
          {submitStatus === 'success' && t('contactFormSuccess')}
          {submitStatus === 'error' && t('contactFormError')}
        </p>
      </div>
    </Form>
  );
};

export default ContactForm;
