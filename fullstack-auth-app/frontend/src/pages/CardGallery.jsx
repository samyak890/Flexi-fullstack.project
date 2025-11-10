import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CardAPI } from '../services/api';
import ThreeCard from '../components/ThreeCard';

const CardGallery = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await CardAPI.list();
      setCards(res.data);
    } catch (err) {
      setError('Failed to load cards');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    try {
      await CardAPI.remove(id);
      setCards((c) => c.filter((x) => x._id !== id));
    } catch {
      alert('Delete failed');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const startEdit = (card) => {
    setEditingId(card._id);
    setEditForm({ name: card.name, title: card.title, company: card.company, theme: card.theme });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('theme.')) {
      const key = name.split('.')[1];
      setEditForm((f) => ({ ...f, theme: { ...f.theme, [key]: value } }));
    } else {
      setEditForm((f) => ({ ...f, [name]: value }));
    }
  };

  const saveEdit = async (id) => {
    try {
      const res = await CardAPI.update(id, editForm);
      setCards((cards) => cards.map((c) => (c._id === id ? res.data : c)));
      setEditingId(null);
      setEditForm(null);
    } catch (err) {
      alert('Update failed');
    }
  };

  const cancelEdit = () => { setEditingId(null); setEditForm(null); };

  return (
    <div className="container-narrow fade-in">
      <div className="surface">
        <h2>My Cards</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginTop:'1rem' }}>
        {cards.map((card) => {
          const isEditing = editingId === card._id;
          const t = isEditing ? editForm : card;
          return (
            <div key={card._id} style={{ background:'#fff', borderRadius:'1rem', padding:'1rem', boxShadow:'0 8px 24px rgba(0,0,0,0.08)' }}>
              <ThreeCard theme={t.theme} name={t.name} title={t.title} company={t.company} />
              <div style={{textAlign:'left'}}>
                {isEditing ? (
                  <>
                    <input name="name" value={editForm.name} onChange={handleEditChange} />
                    <input name="title" value={editForm.title} onChange={handleEditChange} />
                    <input name="company" value={editForm.company} onChange={handleEditChange} />
                    <div style={{display:'flex', gap:'0.5rem', marginTop:'0.5rem'}}>
                      <input style={{width:'50%'}} type="color" name="theme.primary" value={editForm.theme.primary} onChange={handleEditChange} />
                      <input style={{width:'50%'}} type="color" name="theme.secondary" value={editForm.theme.secondary} onChange={handleEditChange} />
                    </div>
                    <div style={{display:'flex', gap:'0.5rem', marginTop:'0.5rem'}}>
                      <button type="button" onClick={() => saveEdit(card._id)}>Save</button>
                      <button type="button" onClick={cancelEdit} className="logout-btn">Cancel</button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 style={{margin:'0.5rem 0'}}>{card.name}</h3>
                    <p style={{margin:0, color:'#4a5568'}}>{card.title} • {card.company}</p>
                    <div style={{display:'flex', gap:'0.5rem', marginTop:'0.75rem'}}>
                      <button type="button" onClick={() => startEdit(card)}>Edit</button>
                      <Link to={`/cards/${card._id}`}><button type="button" style={{background:'linear-gradient(90deg,#0ea5e9,#0284c7)'}}>Details</button></Link>
                      <button onClick={() => onDelete(card._id)} className="logout-btn">Delete</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
};

export default CardGallery;
