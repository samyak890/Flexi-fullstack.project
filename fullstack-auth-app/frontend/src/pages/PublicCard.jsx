import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { CardAPI } from '../services/api';
import ThreeCard from '../components/ThreeCard';

const PublicCard = () => {
  const { slug } = useParams();
  const [card, setCard] = useState(null);
  const [error, setError] = useState('');
  const previewRef = useRef();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await CardAPI.getPublic(slug);
        setCard(res.data);
      } catch (err) {
        setError('Public card not found');
      }
    };
    load();
  }, [slug]);

  if (error) return <div className="container-narrow"><div className="surface error">{error}</div></div>;
  if (!card) return <div className="container-narrow"><div className="surface">Loading...</div></div>;

  return (
    <div className="container-narrow fade-in">
      <div className="surface">
        <h2>{card.name}</h2>
        <ThreeCard ref={previewRef} theme={card.theme} name={card.name} title={card.title} company={card.company} />
        <p style={{color:'var(--text-secondary)'}}>{card.title} • {card.company}</p>
      </div>
    </div>
  );
};

export default PublicCard;