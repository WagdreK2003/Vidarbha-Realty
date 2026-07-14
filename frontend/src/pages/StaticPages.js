// AboutPage.js
import React from 'react';
import { FiTarget, FiUsers, FiAward, FiHeart } from 'react-icons/fi';

export function AboutPage() {
  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container" style={{ maxWidth: 860 }}>
        <div className="page-header">
          <h1>About VidarbhaRealty</h1>
          <p>Connecting property buyers and sellers across the Vidarbha region since 2024</p>
        </div>

        <div className="card" style={{ padding: 40, marginBottom: 32 }}>
          <h2 style={{ marginBottom: 16 }}>Our Story</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16 }}>
            VidarbhaRealty was born from a simple observation: the people of Vidarbha deserved a dedicated real estate platform that truly understood their region. While larger platforms covered metro cities, the rich and growing real estate market spanning Nagpur, Amravati, Yavatmal, Akola, and Washim was underserved.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            We built VidarbhaRealty to bridge this gap — a platform by locals, for locals. Our mission is to make property transactions transparent, simple, and accessible for everyone in the Vidarbha region.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 20, marginBottom: 40 }}>
          {[
            { icon: <FiTarget />, title: 'Our Mission', desc: 'Simplify real estate for every family in Vidarbha' },
            { icon: <FiUsers />, title: 'Community First', desc: 'Built around trust and local knowledge' },
            { icon: <FiAward />, title: 'Excellence', desc: 'High-quality listings with accurate information' },
            { icon: <FiHeart />, title: 'Made with Love', desc: 'Crafted with care for the people of Vidarbha' },
          ].map((v, i) => (
            <div key={i} className="card" style={{ padding: 24, textAlign: 'center' }}>
              <div style={{ width: 44, height: 44, background: '#FDEEE7', color: 'var(--primary)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, margin: '0 auto 12px' }}>{v.icon}</div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: 6 }}>{v.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 32 }}>
          <h2 style={{ marginBottom: 16 }}>Cities We Cover</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
            {[['🍊', 'Nagpur', 'Orange City & Commercial Hub'], ['🏛️', 'Amravati', 'Educational Center'], ['🌾', 'Yavatmal', 'Cotton Belt District'], ['🏭', 'Akola', 'Industrial Town'], ['🏰', 'Washim', 'Heritage Town']].map(([e, c, d]) => (
              <div key={c} style={{ padding: 16, background: 'var(--bg-subtle)', borderRadius: 10, textAlign: 'center' }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{e}</div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{c}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesPage() {
  const services = [
    { emoji: '🏠', title: 'Property Listing', desc: 'List your property for free with photos, detailed description, and pricing. Reach thousands of potential buyers across Vidarbha.' },
    { emoji: '🔍', title: 'Property Search', desc: 'Advanced search and filter by city, property type, price range, and more. Find exactly what you\'re looking for.' },
    { emoji: '💬', title: 'Direct Messaging', desc: 'Connect directly with property owners through our built-in messaging system. No middlemen, no delays.' },
    { emoji: '❤️', title: 'Save Favourites', desc: 'Save properties you\'re interested in and revisit them anytime from your profile.' },
    { emoji: '📊', title: 'Smart Recommendations', desc: 'Get personalized property recommendations based on your city and browsing history.' },
    { emoji: '👤', title: 'User Profiles', desc: 'Create your profile, manage your listings, and track all your property enquiries in one place.' },
  ];
  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Our Services</h1>
          <p>Everything you need to buy, sell, or explore properties in Vidarbha</p>
        </div>
        <div className="grid-3">
          {services.map((s, i) => (
            <div key={i} className="card" style={{ padding: 28 }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{s.emoji}</div>
              <h3 style={{ marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="card" style={{ padding: 36, marginTop: 40, textAlign: 'center', background: 'linear-gradient(135deg, #FDEEE7, #FFF5F0)' }}>
          <h2 style={{ marginBottom: 10 }}>All Services Are Free</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
            VidarbhaRealty is completely free for buyers and sellers. No hidden charges, no listing fees, no commission.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = React.useState({ name: '', email: '', subject: '', message: '' });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); alert('Thank you! We will get back to you soon. (This is a demo form)'); setForm({ name: '', email: '', subject: '', message: '' }); };
  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header">
          <h1>Contact Us</h1>
          <p>Have a question or feedback? We'd love to hear from you.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div>
            <div className="card" style={{ padding: 28, marginBottom: 20 }}>
              <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Get In Touch</h3>
              {[['📍', 'Address', 'Nagpur, Maharashtra, India'], ['📞', 'Phone', '+91 98765 43210'], ['📧', 'Email', 'info@vidarbharealty.com'], ['🕐', 'Hours', 'Mon-Sat, 9AM – 6PM']].map(([e, l, v]) => (
                <div key={l} style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
                  <span style={{ fontSize: 18 }}>{e}</span>
                  <div><div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{l}</div><div style={{ fontSize: 14, fontWeight: 500 }}>{v}</div></div>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h3 style={{ fontSize: '1rem' }}>Send a Message</h3>
            <div className="form-group"><label className="form-label">Name</label><input required value={form.name} onChange={set('name')} className="form-input" placeholder="Your name" /></div>
            <div className="form-group"><label className="form-label">Email</label><input type="email" required value={form.email} onChange={set('email')} className="form-input" placeholder="your@email.com" /></div>
            <div className="form-group"><label className="form-label">Subject</label><input required value={form.subject} onChange={set('subject')} className="form-input" placeholder="How can we help?" /></div>
            <div className="form-group"><label className="form-label">Message</label><textarea required rows={4} value={form.message} onChange={set('message')} className="form-input" placeholder="Write your message here…" /></div>
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  const sections = [
    { title: '1. Acceptance of Terms', content: 'By using VidarbhaRealty, you agree to these terms and conditions. If you disagree with any part, please do not use our platform.' },
    { title: '2. User Accounts', content: 'You are responsible for maintaining the confidentiality of your account credentials. You must provide accurate information during registration. Users may not create multiple accounts.' },
    { title: '3. Property Listings', content: 'All property listings must be accurate and truthful. Users must have the legal right to list or sell the property they post. Fraudulent or misleading listings will be removed.' },
    { title: '4. Messaging', content: 'Our messaging system is for property-related communication only. Spamming, harassment, or inappropriate communication is strictly prohibited and may result in account suspension.' },
    { title: '5. No Liability', content: 'VidarbhaRealty is a listing platform only. We do not verify property ownership or guarantee the accuracy of listings. Users must conduct their own due diligence before any transaction.' },
    { title: '6. Privacy', content: 'We collect only the information necessary to provide our services. Your contact information is shared only when you choose to communicate with other users through our platform.' },
    { title: '7. Prohibited Activities', content: 'Users may not use the platform for illegal activities, post false information, impersonate others, or violate any applicable laws.' },
    { title: '8. Changes to Terms', content: 'We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.' },
  ];
  return (
    <div style={{ padding: '48px 0 80px' }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header"><h1>Terms & Conditions</h1><p>Please read these terms carefully before using VidarbhaRealty</p></div>
        <div className="card" style={{ padding: 40 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 32 }}>Last updated: January 2024</p>
          {sections.map((s, i) => (
            <div key={i} style={{ marginBottom: 28 }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: 14 }}>{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', padding: 40 }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>🏚️</div>
      <h1 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: 8 }}>404</h1>
      <h2 style={{ marginBottom: 12 }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>The page you're looking for doesn't exist or has been moved.</p>
      <a href="/" className="btn btn-primary btn-lg">Go Back Home</a>
    </div>
  );
}
