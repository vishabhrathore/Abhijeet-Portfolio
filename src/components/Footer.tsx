import emailjs from "@emailjs/browser";
import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { FormEvent, useState } from "react";
import { profile } from "../data/portfolio";

export const Footer = () => {
  const [form, setForm] = useState({ name: "", email: "", contact: "", message: "" });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!/^\d{10}$/.test(form.contact)) { setStatus("Enter a valid 10-digit contact number."); return; }
    setLoading(true); setStatus("Sending your message…");
    try {
      await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", form, "YOUR_PUBLIC_KEY");
      setStatus("Message sent. I’ll be in touch soon."); setForm({ name: "", email: "", contact: "", message: "" });
    } catch { setStatus(`Unable to send right now. Email ${profile.email} directly.`); }
    finally { setLoading(false); }
  };

  return <footer id="contact" className="footer"><div className="footer-shell">
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="footer-heading"><p>Start a conversation</p><h2>Let’s build something <em>great.</em></h2></motion.div>
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row"><label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label><label>Contact number<input required inputMode="numeric" maxLength={10} value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value.replace(/\D/g, "") })} placeholder="10-digit number" /></label></div>
      <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
      <label>How can I help?<textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about the role or project…" /></label>
      <button className="button button-accent" disabled={loading}>{loading ? "Sending…" : "Send message"}<Send size={16} /></button>{status && <p className="form-status" role="status">{status}</p>}
    </form>
    <div className="contact-links"><a href={`mailto:${profile.email}`}><Mail /><span>{profile.email}</span></a><a href="tel:+916392779856"><Phone /><span>{profile.phone}</span></a><span><MapPin /><span>{profile.location}</span></span><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /><span>LinkedIn</span></a></div>
    <div className="copyright">© {new Date().getFullYear()} {profile.name} · Designed with purpose</div>
  </div></footer>;
};
