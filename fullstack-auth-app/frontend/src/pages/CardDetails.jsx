import { useEffect, useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { useParams } from 'react-router-dom';
import { CardAPI } from '../services/api';
import ThreeCard from '../components/ThreeCard';

const CardDetails = () => {
  const { id } = useParams();
  const [card, setCard] = useState(null);
  const [error, setError] = useState('');
  const previewRef = useRef();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await CardAPI.get(id);
        setCard(res.data);
      } catch (err) {
        setError('Failed to load card');
      }
    };
    load();
  }, [id]);

  const handleExportPNG = () => {
    if (!previewRef.current) return;
    const dataUrl = previewRef.current.toDataURL();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${card?.name || 'card'}.png`;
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
    pdf.save(`${card?.name || 'card'}.pdf`);
  };

  if (error) return <div className="container-narrow"><div className="surface error">{error}</div></div>;
  if (!card) return <div className="container-narrow"><div className="surface">Loading...</div></div>;

  return (
    <div className="container-narrow fade-in">
      <div className="surface">
        <h2>{card.name}</h2>
  <ThreeCard ref={previewRef} theme={card.theme} name={card.name} title={card.title} company={card.company} />
        <p style={{color:'var(--text-secondary)'}}>{card.title} • {card.company}</p>
        <div style={{display:'flex', gap:'0.75rem', marginTop:'0.75rem'}}>
          <button onClick={handleExportPNG}>Export PNG</button>
          <button onClick={handleExportPDF} style={{background:'linear-gradient(90deg,#ef4444,#dc2626)'}}>Export PDF</button>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
