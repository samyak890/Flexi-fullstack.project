import { Link } from 'react-router-dom';
import ThreeCard from '../components/ThreeCard';

const Landing = () => {
  return (
    <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',background:'radial-gradient(circle at 60% 40%, #e0e7ff 0%, #c7d2fe 60%, #f1f5f9 100%)'}}>
      <header style={{marginTop:'3rem',textAlign:'center'}}>
        <h1 style={{fontSize:'2.8rem',fontWeight:800,letterSpacing:'-1px',color:'#3730a3',marginBottom:'0.5rem'}}>Digital Business Card Generator</h1>
        <p style={{fontSize:'1.25rem',color:'#475569',maxWidth:520,margin:'0 auto 2.5rem'}}>Create, customize, and share your own interactive 3D business card. Perfect for students, professionals, and anyone who wants to stand out—no design skills required.</p>
        <div style={{display:'flex',justifyContent:'center',gap:'1rem',marginBottom:'2.5rem'}}>
          <Link to="/signup"><button style={{fontWeight:700,fontSize:'1.1rem',padding:'0.9rem 2.2rem'}}>Get Started</button></Link>
          <Link to="/login"><button style={{background:'linear-gradient(90deg,#818cf8,#6366f1)',fontWeight:700,fontSize:'1.1rem',padding:'0.9rem 2.2rem'}}>Login</button></Link>
        </div>
      </header>
      <div style={{width:340,maxWidth:'90vw',margin:'0 auto 3rem'}}>
        <ThreeCard theme={{primary:'#6366f1',secondary:'#818cf8'}} name="Your Name" title="Student" company="School Name" />
      </div>
      <section id="features" style={{marginTop:'1.5rem',width:'100%',maxWidth:900}}>
        <h2 style={{textAlign:'center',color:'#3730a3',fontWeight:700}}>Features</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.2rem', marginTop:'1.2rem'}}>
          <div className="surface" style={{padding:'1.2rem'}}>
            <h4>3D Previews</h4>
            <p style={{color:'var(--text-secondary)'}}>Real-time 3D previews powered by three.js and react-three-fiber.</p>
          </div>
          <div className="surface" style={{padding:'1.2rem'}}>
            <h4>Shareable Links</h4>
            <p style={{color:'var(--text-secondary)'}}>Publish a public link and QR code for instant sharing.</p>
          </div>
          <div className="surface" style={{padding:'1.2rem'}}>
            <h4>Export & Print</h4>
            <p style={{color:'var(--text-secondary)'}}>Export PNG/PDF for easy printing and sharing.</p>
          </div>
        </div>
      </section>
      <footer style={{marginTop:'auto',padding:'1.5rem 0',color:'#64748b',fontSize:'0.95rem',textAlign:'center'}}>
        <span>Made for school project &middot; {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
};

export default Landing;
