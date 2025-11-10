import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav style={{
      maxWidth:'900px', margin:'1rem auto', display:'flex', alignItems:'center', justifyContent:'space-between',
      background:'#ffffffcc', backdropFilter:'blur(8px)', padding:'0.75rem 1rem', borderRadius:'1rem',
      boxShadow:'0 8px 24px rgba(0,0,0,0.08)'
    }}>
      <Link to="/" style={{textDecoration:'none', fontWeight:700, color:'#2d3748'}}>BizCard 3D</Link>
      <div style={{display:'flex', gap:'0.75rem'}}>
        {user ? (
          <>
            <Link to="/app"><button>Dashboard</button></Link>
            <Link to="/builder"><button>Build</button></Link>
            <Link to="/gallery"><button>Gallery</button></Link>
            <button className="logout-btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"><button>Login</button></Link>
            <Link to="/signup"><button>Sign Up</button></Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
