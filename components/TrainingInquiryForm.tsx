"use client";

import { useState } from "react";
import { BRAND } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import tf from "@/styles/training-form.module.css";

const LICENCE_OPTIONS = [
  "Yes — Valid Indian Arms Licence Holder",
  "No — Applying / In Process for Licence",
  "No — Airgun & 10m Target Sports Enthusiast (Non-Licence)",
  "Institutional / Corporate / Security Professional",
];

const DISCIPLINE_OPTIONS = [
  "10m ISSF Olympic Air Pistol & Foundation Stance",
  "10m ISSF Olympic Air Rifle Precision Discipline",
  "Civilian Defensive Firearm Safety & Safe Draw",
  "Tactical Carbine / Rifle Operation & Stoppage Drills",
  "Optics Mounting, Reticle Zeroing & Ballistics Calibration",
  "Firearm Cleaning, Maintenance & Gunsmithing Care",
  "Custom 1-on-1 Comprehensive Range Mentorship",
];

const EXPERIENCE_OPTIONS = [
  "Complete Novice (First Time Handling Any Arm)",
  "Recreational Hobbyist (Occasional Plinking / Airgun)",
  "Active Target Shooter / Rifle Club Member",
  "Experienced Firearm Owner / Competitive Marksman",
];

const SCHEDULE_OPTIONS = [
  "Weekend Intensive Bootcamp (Saturday / Sunday)",
  "Weekday Morning Private Session",
  "Weekday Evening Private Session",
  "Flexible / Need Range Coordinator Guidance",
];

export default function TrainingInquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [licenceStatus, setLicenceStatus] = useState(LICENCE_OPTIONS[0]);
  const [discipline, setDiscipline] = useState(DISCIPLINE_OPTIONS[0]);
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [schedule, setSchedule] = useState(SCHEDULE_OPTIONS[0]);
  const [goals, setGoals] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !goals.trim()) {
      setError("Please provide your name, phone number, and training goals.");
      return;
    }
    setError(null);

    const message = [
      `*SPECIALIZED TRAINING REQUEST — BIG MAN GUNS*`,
      `• *Name:* ${name.trim()}`,
      `• *Phone:* ${phone.trim()}`,
      email.trim() ? `• *Email:* ${email.trim()}` : null,
      city.trim() ? `• *Location:* ${city.trim()}` : null,
      `• *Licence Holder:* ${licenceStatus}`,
      `• *Discipline:* ${discipline}`,
      `• *Experience:* ${experience}`,
      `• *Preferred Schedule:* ${schedule}`,
      `• *Objectives & Goals:* ${goals.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/919851900002?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={tf.success}>
        <p className={tf.successEye}>Request Sent</p>
        <h3 className={tf.successTitle}>We&rsquo;ll be in touch shortly.</h3>
        <p className={tf.successBody}>
          Your WhatsApp should have opened with the training request ready to
          send. Our Range Director reviews every request personally and responds
          within one working day.
        </p>
        <a href={BRAND.phoneHref} className={tf.successPhone}>
          +91 {BRAND.phone}
        </a>
      </div>
    );
  }

  return (
    <form className={tf.form} onSubmit={handleSubmit} noValidate>

      {/* ── Row 1: Identity ── */}
      <div className={tf.row}>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-name">01. Applicant Full Name *</label>
          <input
            id="ti-name"
            className={tf.input}
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Jasmeet Singh"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-phone">02. WhatsApp / Mobile Number *</label>
          <input
            id="ti-phone"
            className={tf.input}
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      {/* ── Row 2: Contact ── */}
      <div className={tf.row}>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-email">03. Email Address (Optional for Syllabus / Records)</label>
          <input
            id="ti-email"
            className={tf.input}
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-city">04. Residential City &amp; State *</label>
          <input
            id="ti-city"
            className={tf.input}
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Chandigarh, Punjab"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
      </div>

      {/* ── Divider ── */}
      <div className={tf.divider}>
        <span className={tf.dividerLabel}>Section B: Statutory Status &amp; Discipline Classification</span>
      </div>

      {/* ── Row 3: Dropdowns ── */}
      <div className={tf.row}>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-licence">05. Arms Licence Holder Status *</label>
          <select
            id="ti-licence"
            className={tf.select}
            value={licenceStatus}
            onChange={(e) => setLicenceStatus(e.target.value)}
          >
            {LICENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-discipline">06. Training Objective / Target Discipline *</label>
          <select
            id="ti-discipline"
            className={tf.select}
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value)}
          >
            {DISCIPLINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Row 4: Experience + Schedule ── */}
      <div className={tf.row}>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-experience">07. Current Experience Level *</label>
          <select
            id="ti-experience"
            className={tf.select}
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          >
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div className={tf.field}>
          <label className={tf.label} htmlFor="ti-schedule">08. Preferred Training Schedule *</label>
          <select
            id="ti-schedule"
            className={tf.select}
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
          >
            {SCHEDULE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Goals textarea ── */}
      <div className={tf.fieldFull}>
        <label className={tf.label} htmlFor="ti-goals">09. Motivation &amp; Detailed Goals *</label>
        <textarea
          id="ti-goals"
          className={tf.textarea}
          required
          rows={5}
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          placeholder="Please describe why you are seeking training, any firearms or airguns currently owned, specific skill milestones you want to achieve, or upcoming trials..."
        />
      </div>

      {/* ── Error ── */}
      {error && <p className={tf.error}>{error}</p>}

      {/* ── Submit ── */}
      <div className={tf.foot}>
        <button type="submit" className={tf.submit}>
          <WhatsAppIcon width={18} height={18} />
          Submit Specialized Training Request
        </button>
        <p className={tf.footNote}>
          Or speak directly to our Range Director:{" "}
          <a href={BRAND.phoneHref} className={tf.footPhone}>
            +91 {BRAND.phone}
          </a>
        </p>
      </div>

    </form>
  );
}
