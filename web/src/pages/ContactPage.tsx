import { FormEvent, useState } from 'react';
import { CheckCircle2, Info, MapPin, MessageCircle, Send, UserCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FOUNDER_PROFILE } from '../data/sampleCityData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta(
    'Contact Digital Quetta — Submit News, Jobs & Business Updates',
    'Send Quetta news tips, job announcements, university updates, Lost & Found notices, local business requests, or partnerships directly on WhatsApp (+923161034858).',
    {
      path: '/contact',
      keywords: [
        'Contact Digital Quetta',
        'Submit Quetta news',
        'Quetta WhatsApp news desk',
        'Harsh Sanam contact',
      ],
      ogImage: '/images/quetta-hero.jpg',
      ogImageAlt: 'Quetta valley view — Digital Quetta Citizen Contact Desk',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ],
      jsonLd: [
        {
          '@type': 'ContactPage',
          name: 'Contact Digital Quetta',
          description: 'Civic desk for news tips, jobs, scholarships, business updates, and partnerships.',
        },
      ],
    },
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Breaking News or Civic Update');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedPreview, setSubmittedPreview] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please include a message of at least 10 characters.');
      return;
    }

    setError('');
    setSubmittedPreview({
      name: trimmedName,
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
    });
  };

  const buildWhatsAppLink = (customText?: string) => {
    if (!customText) return FOUNDER_PROFILE.whatsappUrl;
    return `${FOUNDER_PROFILE.whatsappUrl}?text=${encodeURIComponent(customText)}`;
  };

  return (
    <>
      <PageHero
        eyebrow="Community & Founder Contact"
        title="Have News, Ideas or Suggestions?"
        description="Have something important to share about Quetta? Help us keep our city connected. Send us breaking news, job announcements, education updates, Lost & Found reports, business information, suggestions or partnership inquiries."
        imageUrl="/images/explore-bazaar.jpg"
      />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: 26 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>Prepare a Community Submission</h2>
            <div className="banner banner-info" style={{ marginBottom: 18 }}>
              <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.84rem' }}>
                Prepare your submission or Lost &amp; Found details below and send directly to the Founder on WhatsApp (<strong>{FOUNDER_PROFILE.whatsappNumber}</strong>) for verification.
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label htmlFor="contact-name" style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="search-input"
                  style={{ paddingLeft: 14, paddingRight: 14 }}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Email or Contact Info
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="search-input"
                  style={{ paddingLeft: 14, paddingRight: 14 }}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-topic" style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Submission Category
                </label>
                <select
                  id="contact-topic"
                  className="search-input"
                  style={{ paddingLeft: 14, paddingRight: 14 }}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="Breaking News or Civic Update">Breaking News or Civic Update</option>
                  <option value="Job Announcement">Job Announcement</option>
                  <option value="Education or Scholarship Update">Education or Scholarship Update</option>
                  <option value="Lost & Found Report">Lost &amp; Found Report</option>
                  <option value="Local Business Information">Local Business Information</option>
                  <option value="Suggestions or Partnership Inquiry">Suggestions or Partnership Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                  Details &amp; Official Source Link
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  className="search-input"
                  style={{ padding: 14, resize: 'vertical' }}
                  placeholder="Share news details, official source URL, job notice, Lost & Found location, or partnership inquiry…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              {error && (
                <div className="banner banner-urgent" role="alert" style={{ padding: '10px 14px', fontSize: '0.86rem' }}>
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn-primary">
                <Send size={16} /> Prepare WhatsApp Message
              </button>
            </form>

            {submittedPreview && (
              <div
                style={{
                  marginTop: 18,
                  padding: 16,
                  borderRadius: 14,
                  background: 'var(--emerald-soft)',
                  color: 'var(--emerald)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                  <CheckCircle2 size={18} /> Message Ready to Send
                </div>
                <p style={{ fontSize: '0.86rem' }}>
                  Thank you, <strong>{submittedPreview.name}</strong>. Tap below to open a pre-filled WhatsApp conversation with {FOUNDER_PROFILE.name}:
                </p>
                <a
                  className="btn btn-whatsapp"
                  style={{ marginTop: 10 }}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={buildWhatsAppLink(
                    `Digital Quetta Inquiry (${submittedPreview.topic})\nFrom: ${submittedPreview.name} (${submittedPreview.email})\n\n${submittedPreview.message}`,
                  )}
                >
                  <MessageCircle size={16} /> Send via WhatsApp
                </a>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              className="card"
              style={{
                padding: 26,
                background: 'linear-gradient(135deg, #0a192f 0%, #102a4c 100%)',
                color: '#ffffff',
              }}
            >
              <span
                className="badge"
                style={{
                  background: 'rgba(37, 211, 102, 0.2)',
                  color: '#86efac',
                  alignSelf: 'flex-start',
                  marginBottom: 10,
                }}
              >
                Direct WhatsApp Line
              </span>
              <h2 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: 8 }}>
                Chat with Founder on WhatsApp
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', marginBottom: 16 }}>
                Have something important to share about Quetta? Message <strong>{FOUNDER_PROFILE.name}</strong> directly on WhatsApp at <strong>{FOUNDER_PROFILE.whatsappNumber}</strong>.
              </p>
              <a
                href={FOUNDER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ alignSelf: 'flex-start' }}
              >
                <MessageCircle size={18} /> Chat with Founder on WhatsApp
              </a>
            </div>

            <div className="card" style={{ padding: 24 }}>
              <h2 style={{ fontSize: '1.2rem', marginBottom: 10 }}>Founder &amp; Platform Details</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, color: 'var(--ink-secondary)' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <UserCheck size={18} color="var(--navy-deep)" />
                  <span>
                    <strong>{FOUNDER_PROFILE.name}</strong> — {FOUNDER_PROFILE.title}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <MapPin size={18} color="var(--navy-deep)" />
                  <span>{FOUNDER_PROFILE.location}</span>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <MessageCircle size={18} color="#16a34a" />
                  <span>WhatsApp: {FOUNDER_PROFILE.whatsappNumber}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
