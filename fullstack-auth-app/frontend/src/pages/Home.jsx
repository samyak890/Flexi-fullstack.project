import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ThreeCard from '../components/ThreeCard';
import { CardAPI } from '../services/api';

const Home = () => {
  const { user } = useAuth();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await CardAPI.list();
        setCards(res.data);
      } catch (e) {
        setError('Failed to load your cards');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="container-narrow fade-in" aria-labelledby="dashboard-heading">
      <div className="surface" style={{marginTop:'2.5rem'}}>
        <div style={{textAlign:'center'}}>
          <h2 id="dashboard-heading" style={{fontWeight:800,letterSpacing:'-1px',color:'#3730a3',fontSize:'2.1rem'}}>Welcome, {user?.name || 'User'}!</h2>
          <p style={{color:'#475569',fontSize:'1.05rem',margin:'0.5rem 0 1.5rem'}}>Build, manage, and share your interactive 3D business cards.</p>
          <div style={{width:320,maxWidth:'90vw',margin:'0 auto 1.75rem'}} aria-label="Preview of a sample business card">
            <ThreeCard theme={{primary:'#6366f1',secondary:'#818cf8'}} name={user?.name || 'Your Name'} title="Student" company="School Name" />
          </div>
          <div style={{display:'flex', flexWrap:'wrap', gap:'0.75rem', justifyContent:'center', marginTop:'0.5rem'}}>
            <Link to="/builder"><button aria-label="Create a new business card">Create Card</button></Link>
            <Link to="/gallery"><button aria-label="View all your cards" style={{background:'linear-gradient(90deg, #48bb78 0%, #38a169 100%)'}}>Full Gallery</button></Link>
          </div>
        </div>

        <hr style={{margin:'2.25rem 0', border:'none', borderTop:'1px solid #e2e8f0'}} />
        <section aria-labelledby="recent-cards-heading">
          <h3 id="recent-cards-heading" style={{margin:'0 0 0.75rem',fontSize:'1.35rem',fontWeight:700,color:'#334155'}}>Your Cards</h3>
          {loading && <p>Loading cards…</p>}
          {error && <p className="error" role="alert">{error}</p>}
          {!loading && !error && cards.length === 0 && (
            <div style={{padding:'1rem', background:'#f8fafc', border:'1px dashed #cbd5e1', borderRadius:'0.75rem'}}>
              <p style={{margin:0,color:'#64748b'}}>You haven't created any cards yet. Click <strong>Create Card</strong> to get started.</p>
            </div>
          )}
          {!loading && !error && cards.length > 0 && (
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px,1fr))', gap:'1rem'}}>
              {cards.slice(0,6).map(card => (
                <div key={card._id} className="surface" style={{padding:'0.75rem',borderRadius:'0.85rem'}}>
                  <div style={{height:180,display:'flex',alignItems:'center',justifyContent:'center'}}>
                    <ThreeCard theme={card.theme} name={card.name} title={card.title} company={card.company} />
                  </div>
                  <h4 style={{margin:'0.5rem 0 0.25rem',fontSize:'1rem'}}>{card.name}</h4>
                  <p style={{margin:0,fontSize:'0.8rem',color:'#64748b'}}>{card.title} • {card.company}</p>
                  <div style={{display:'flex',flexWrap:'wrap',gap:'0.4rem',marginTop:'0.6rem'}}>
                    <Link to={`/cards/${card._id}`}><button style={{padding:'0.4rem 0.6rem',fontSize:'0.75rem'}}>Details</button></Link>
                    <Link to={`/gallery`}><button style={{padding:'0.4rem 0.6rem',fontSize:'0.75rem',background:'linear-gradient(90deg,#0ea5e9,#0284c7)'}}>Manage</button></Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          {cards.length > 6 && (
            <div style={{textAlign:'right',marginTop:'0.75rem'}}>
              <Link to="/gallery" aria-label="View all cards"><button style={{padding:'0.5rem 1rem',fontSize:'0.8rem'}}>View All ({cards.length})</button></Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
