import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { PROFILE } from "../../data/profile.js";
import { buildMailtoUrl, validateContactForm } from "../../utils/contact.js";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "../common/BrandIcons.jsx";
import SectionHeader from "../common/SectionHeader.jsx";

export default function ContactSection({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formError, setFormError] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify("Email address copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify(PROFILE.email);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, error } = validateContactForm(form);
    if (!valid) {
      setFormError(error);
      return;
    }
    setFormError("");
    window.location.href = buildMailtoUrl(PROFILE.email, form);
    onNotify("Opening email draft in your mail client");
  };

  return (
    <section id="contact" className="section">
      <div className="container reveal">
        <SectionHeader index="08" eyebrow="CONTACT" title="Get in Touch" />

        <div className="contact-grid">
          <div>
            <div className="contact-item">
              <div>
                <div className="contact-item-label">
                  <Mail size={13} /> Email
                </div>
                <div className="contact-item-val">{PROFILE.email}</div>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={copyEmail}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="contact-item">
              <div>
                <div className="contact-item-label">
                  <GitHubIcon size={13} /> GitHub
                </div>
                <div className="contact-item-val">github.com/tusharr-mishra</div>
              </div>
              <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="text-link">
                Open <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="contact-item">
              <div>
                <div className="contact-item-label">
                  <LinkedInIcon size={13} /> LinkedIn
                </div>
                <div className="contact-item-val">linkedin.com/in/tusharr-mishra</div>
              </div>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Open <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="contact-item">
              <div>
                <div className="contact-item-label">
                  <LeetCodeIcon size={13} /> LeetCode
                </div>
                <div className="contact-item-val">leetcode.com/u/tusharr_mishra</div>
              </div>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Open <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="contact-item">
              <div>
                <div className="contact-item-label">
                  <MapPin size={13} /> Location
                </div>
                <div className="contact-item-val">{PROFILE.location}</div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alex Morgan"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="alex@company.com"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Software engineering role, research collaboration, or inquiry..."
              />
            </div>
            {formError && (
              <p role="alert" style={{ color: "#d8b4fe", fontSize: "0.88rem", marginBottom: "0.8rem" }}>
                {formError}
              </p>
            )}
            <button type="submit" className="btn btn-primary">
              <Mail size={16} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
