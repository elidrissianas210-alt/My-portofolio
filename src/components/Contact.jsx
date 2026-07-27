import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import SectionHeader from './SectionHeader.jsx';
import { sectionFade } from '../utils/animations.js';

const initialFormData = {
  name: '',
  email: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const validateForm = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return 'Please fill in your name, email, and message.';
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    const validationMessage = validateForm();

    if (validationMessage) {
      setStatus({ type: 'error', message: validationMessage });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'Email service is not configured. Please try again later.',
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        },
        { publicKey },
      );

      setFormData(initialFormData);
      setStatus({
        type: 'success',
        message: 'Message sent successfully. I will get back to you soon.',
      });
    } catch (error) {
      console.error('EmailJS send failed:', error);
      setStatus({
        type: 'error',
        message: 'Unable to send your message right now. Please try again.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.section
      id="contact"
      className="section-padding"
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      <div className="container-wide">
        <motion.div
          className="grid gap-16 lg:grid-cols-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="mb-5 font-mono-label text-xs uppercase tracking-[0.34em] text-[#00d9fa]">
              Contact
            </p>
            <h2 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-[#e2e2e2] sm:text-5xl lg:text-6xl">
              Let&apos;s talk <span className="text-[#00d9fa]">solutions</span>.
            </h2>
            <p className="mt-8 max-w-md text-xl leading-8 text-[#bac9cd]">
              Currently available for frontend development, React interfaces,
              and dashboard work. Reach out and let us build something
              exceptional.
            </p>
            <div className="mt-12 space-y-8">
              <a
                href="mailto:anaselidrissi0808@gmail.com"
                className="group flex items-center gap-6"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-[#00d9fa] transition group-hover:border-[#00d9fa]">
                  <FiMail size={22} />
                </span>
                <span>
                  <span className="mb-1 block font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2]/40">
                    Email
                  </span>
                  <span className="text-xl text-[#e2e2e2]">anaselidrissi0808@gmail.com</span>
                </span>
              </a>
              <p className="flex items-center gap-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-[#00d9fa]">
                  <FiMapPin size={22} />
                </span>
                <span className="text-xl text-[#e2e2e2]">Open to remote collaboration</span>
              </p>
            </div>
            <div className="mt-8 flex gap-3">
              {[
                {
                  Icon: FiGithub,
                  href: 'https://github.com/Anasdev102',
                  label: 'GitHub profile',
                },
                {
                  Icon: FiLinkedin,
                  href: 'https://www.linkedin.com/in/anas-el-idrissi-71b739328/',
                  label: 'LinkedIn profile',
                },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/10 text-[#e2e2e2] transition hover:border-[#00d9fa] hover:text-[#00d9fa]"
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <Icon size={19} />
                </motion.a>
              ))}
            </div>
          </div>

          <form
            className="space-y-10 border border-white/5 bg-[#0e0e0e] p-8 sm:p-12"
            onSubmit={handleSubmit}
            noValidate
          >
            {[
              ['Full Name', 'text', 'John Doe', 'name'],
              ['Email Address', 'email', 'john@example.com', 'email'],
            ].map(([label, type, placeholder, name]) => (
              <label key={label} className="block space-y-3">
                <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2]/60">
                  {label}
                </span>
                <input
                  className="w-full border-0 border-b border-white/10 bg-transparent px-0 pb-4 text-xl text-[#e2e2e2] outline-none transition placeholder:text-white/10 focus:border-[#00d9fa] focus:ring-0"
                  type={type}
                  name={name}
                  placeholder={placeholder}
                  value={formData[name]}
                  onChange={handleChange}
                  required
                />
              </label>
            ))}
            <label className="block space-y-3">
              <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2]/60">
                Message
              </span>
              <textarea
                className="min-h-32 w-full resize-none border-0 border-b border-white/10 bg-transparent px-0 pb-4 text-xl text-[#e2e2e2] outline-none transition placeholder:text-white/10 focus:border-[#00d9fa] focus:ring-0"
                name="message"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </label>
            {status.message ? (
              <p
                className={`font-mono-label text-xs uppercase tracking-[0.14em] ${
                  status.type === 'success' ? 'text-[#00d9fa]' : 'text-red-300'
                }`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            ) : null}
            <motion.button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#b7f0ff] py-6 font-mono-label text-xs font-bold uppercase tracking-[0.2em] text-[#00363f] transition hover:bg-[#00d9fa]"
              disabled={isSending}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {isSending ? 'Sending...' : 'Send Message'} <FiSend />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Contact;
