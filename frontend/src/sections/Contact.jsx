import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, SendHorizontal, Loader2 } from "lucide-react";
import { toast } from "sonner";
import SectionHeading, { Reveal } from "../components/SectionHeading";
import { personal } from "../data/personal";

const API = process.env.REACT_APP_BACKEND_URL
  ? `${process.env.REACT_APP_BACKEND_URL}/api`
  : "/api";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  return (
    <section id="contact" data-testid="contact-section" className="relative py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <SectionHeading
          eyebrow="CONTACT"
          title="Let's Build Something Great Together"
          description="I'm open to opportunities in DevOps Engineering, AWS Cloud Engineering, Cloud Infrastructure, and related technology roles."
          testid="contact-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4" data-testid="contact-info-cards">
            {[
              { icon: Mail, label: "EMAIL", value: personal.email, href: `mailto:${personal.email}`, testid: "contact-info-email" },
              { icon: Phone, label: "PHONE", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}`, testid: "contact-info-phone" },
              { icon: MapPin, label: "LOCATION", value: personal.location, href: null, testid: "contact-info-location" },
              { icon: Linkedin, label: "LINKEDIN", value: "in/muthu-prasanna", href: personal.linkedin, testid: "contact-info-linkedin" },
              { icon: Github, label: "GITHUB", value: "prasanna1603-del", href: personal.github, testid: "contact-info-github" },
            ].map((c, i) => (
              <Reveal key={c.label} delay={0.06 * i}>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    data-testid={c.testid}
                    className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-neon/40 hover:shadow-glow-cyan transition-all duration-500 group"
                  >
                    <span className="p-3 rounded-xl bg-ink/80 border border-neon/20 text-neon group-hover:scale-110 transition-transform duration-300">
                      <c.icon size={18} />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] tracking-[0.25em] text-mist/70">{c.label}</span>
                      <span className="block text-sm font-medium text-white mt-0.5 break-all">{c.value}</span>
                    </span>
                  </a>
                ) : (
                  <div data-testid={c.testid} className="glass rounded-2xl p-5 flex items-center gap-4">
                    <span className="p-3 rounded-xl bg-ink/80 border border-neon/20 text-neon">
                      <c.icon size={18} />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] tracking-[0.25em] text-mist/70">{c.label}</span>
                      <span className="block text-sm font-medium text-white mt-0.5">{c.value}</span>
                    </span>
                  </div>
                )}
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="glass rounded-2xl p-6" data-testid="contact-roles-pursuing">
                <p className="font-mono text-[10px] tracking-[0.25em] text-neon mb-3">ROLES I'M PURSUING</p>
                <div className="flex flex-wrap gap-2">
                  {personal.rolesPursuing.map((r) => (
                    <span key={r} className="px-3 py-1.5 rounded-full border border-mint/25 bg-mint/5 text-[11px] font-mono text-mint/90">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: null });
  };

  const validate = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name";
    if (!EMAIL_RE.test(form.email)) errs.email = "Please enter a valid email address";
    if (form.subject.trim().length < 3) errs.subject = "Please add a subject";
    if (form.message.trim().length < 10) errs.message = "Message should be at least 10 characters";
    return errs;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSending(true);
    try {
      const res = await fetch(`${API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        toast.success("Message sent successfully! I'll get back to you soon.", { description: data.delivered === false ? "Saved — email delivery may be delayed." : undefined });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error(data.detail || "Failed to send message. Please try again.");
      }
    } catch {
      toast.error("Network error — please try again in a moment.");
    } finally {
      setSending(false);
    }
  };

  const fieldCls = (k) =>
    `w-full rounded-xl bg-ink/70 border px-4 py-3.5 text-sm text-white placeholder:text-mist/50 outline-none transition-all duration-300 focus:border-neon/60 focus:shadow-glow-cyan ${
      errors[k] ? "border-red-400/70" : "border-white/12"
    }`;

  return (
    <Reveal delay={0.1} className="lg:col-span-7">
      <form
        onSubmit={onSubmit}
        noValidate
        data-testid="contact-form"
        className="glass rounded-3xl p-7 sm:p-9 space-y-5 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-px animated-gradient" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cf-name" className="block font-mono text-[10px] tracking-[0.25em] text-mist mb-2">
              YOUR NAME <span className="text-neon">*</span>
            </label>
            <input
              id="cf-name"
              data-testid="contact-form-name"
              className={fieldCls("name")}
              placeholder="Jane Recruiter"
              value={form.name}
              onChange={set("name")}
              aria-invalid={!!errors.name}
            />
            {errors.name && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-form-name-error">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="cf-email" className="block font-mono text-[10px] tracking-[0.25em] text-mist mb-2">
              YOUR EMAIL <span className="text-neon">*</span>
            </label>
            <input
              id="cf-email"
              type="email"
              data-testid="contact-form-email"
              className={fieldCls("email")}
              placeholder="jane@company.com"
              value={form.email}
              onChange={set("email")}
              aria-invalid={!!errors.email}
            />
            {errors.email && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-form-email-error">{errors.email}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="cf-subject" className="block font-mono text-[10px] tracking-[0.25em] text-mist mb-2">
            SUBJECT <span className="text-neon">*</span>
          </label>
          <input
            id="cf-subject"
            data-testid="contact-form-subject"
            className={fieldCls("subject")}
            placeholder="DevOps opportunity at your company"
            value={form.subject}
            onChange={set("subject")}
            aria-invalid={!!errors.subject}
          />
          {errors.subject && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-form-subject-error">{errors.subject}</p>}
        </div>
        <div>
          <label htmlFor="cf-message" className="block font-mono text-[10px] tracking-[0.25em] text-mist mb-2">
            MESSAGE <span className="text-neon">*</span>
          </label>
          <textarea
            id="cf-message"
            data-testid="contact-form-message"
            rows={5}
            className={`${fieldCls("message")} resize-none`}
            placeholder="Tell me about the role or project…"
            value={form.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className="mt-1.5 text-xs text-red-400" data-testid="contact-form-message-error">{errors.message}</p>}
        </div>
        <button
          type="submit"
          data-testid="contact-form-submit-button"
          disabled={sending}
          className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl animated-gradient text-ink font-bold text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          {sending ? <Loader2 size={17} className="animate-spin" /> : <SendHorizontal size={17} />}
          {sending ? "Transmitting…" : "Send Message"}
        </button>
      </form>
    </Reveal>
  );
}
