import { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { CardAPI } from '../services/api';
import ThreeCard from '../components/ThreeCard';
import QRCode from 'qrcode';

const defaultTheme = { primary: '#667eea', secondary: '#5a67d8' };

const CardBuilder = () => {
  const [form, setForm] = useState({
    name: '', title: '', company: '', email: '', phone: '', website: '',
    theme: defaultTheme,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [slug, setSlug] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const previewRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('theme.')) {
      const key = name.split('.')[1];
      setForm((f) => ({ ...f, theme: { ...f.theme, [key]: value } }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true); setMessage('');
    try {
      const res = await CardAPI.create(form);
      setMessage('Card saved!');
      if (res.data.slug) {
        setSlug(res.data.slug);
        const url = `${window.location.origin}/public/${res.data.slug}`;
        const qr = await QRCode.toDataURL(url);
        setQrDataUrl(qr);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleExportPNG = () => {
    if (!previewRef.current) return;
    const dataUrl = previewRef.current.toDataURL();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${form.name || 'card'}.png`;
    a.click();
  };

  const handleExportPDF = () => {
    if (!previewRef.current) return;
    const dataUrl = previewRef.current.toDataURL();
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = Math.min(600, pageWidth - 80);
    const imgHeight = imgWidth * (260 / (document.querySelector('[aria-label="3D business card preview"]').clientWidth || 600));
    const x = (pageWidth - imgWidth) / 2;
    const y = (pageHeight - imgHeight) / 2;
    pdf.addImage(dataUrl, 'PNG', x, y, imgWidth, imgHeight);
    pdf.save(`${form.name || 'card'}.pdf`);
  };

  return (
    <div className="container-narrow fade-in">
      <div className="surface">
        <h2>Create Business Card</h2>
  <ThreeCard ref={previewRef} theme={form.theme} name={form.name} title={form.title} company={form.company} />
        <form onSubmit={handleSubmit} style={{marginTop:'1rem'}}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="website" placeholder="Website" value={form.website} onChange={handleChange} />
        <label style={{textAlign:'left', fontSize:'0.8rem', color:'#4a5568'}}>Theme Colors</label>
        <input name="theme.primary" type="color" value={form.theme.primary} onChange={handleChange} />
        <input name="theme.secondary" type="color" value={form.theme.secondary} onChange={handleChange} />
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Card'}</button>
        {slug && (
          <div style={{marginTop:'1rem'}}>
            <p style={{fontSize:'0.85rem', color:'var(--text-secondary)'}}>Public URL: <code style={{background:'#f1f5f9', padding:'0.2rem 0.4rem', borderRadius:'4px'}}>{`${window.location.origin}/public/${slug}`}</code></p>
            {qrDataUrl && <img src={qrDataUrl} alt="QR Code" style={{width:120, height:120, marginTop:'0.5rem'}} />}
            <button type="button" onClick={handleExportPNG} style={{marginTop:'0.5rem', background:'linear-gradient(90deg,#0ea5e9,#0284c7)'}}>Export PNG</button>
            <button type="button" onClick={handleExportPDF} style={{marginTop:'0.5rem', marginLeft:'.5rem', background:'linear-gradient(90deg,#ef4444,#dc2626)'}}>Export PDF</button>
          </div>
        )}
        {message && <div className={message.includes('failed') ? 'error' : ''}>{message}</div>}
        </form>
      </div>
    </div>
  );
};

export default CardBuilder;
