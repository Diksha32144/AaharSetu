import React, { useEffect, useState } from 'react';
import {
  Utensils,
  MapPin,
  User,
  Phone,
  HeartHandshake,
  LocateFixed,
  RotateCcw,
  LogIn,
  UserPlus,
  LogOut,
  Home,
  Map,
} from 'lucide-react';
import LandingPage from './components/LandingPage';
import FoodMap from './components/FoodMap';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' or 'map'
  const [foodPosts, setFoodPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [radius, setRadius] = useState(10);
  const [isNearbyMode, setIsNearbyMode] = useState(false);

  // Auth states
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  // Restore saved login session on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem('aaharsetu_token');
    const savedUser = localStorage.getItem('aaharsetu_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Load all available meals
  const fetchAllFood = () => {
    fetch('http://localhost:5000/api/food')
      .then((res) => res.json())
      .then((data) => {
        setFoodPosts(data);
        setIsNearbyMode(false);
      })
      .catch((err) => console.error('Error fetching food posts:', err));
  };

  useEffect(() => {
    fetchAllFood();
  }, []);

  // Filter nearby meals
  const handleFindNearby = () => {
    const queryNearby = (lat, lng) => {
      fetch(`http://localhost:5000/api/food/nearby?latitude=${lat}&longitude=${lng}&radius=${radius}`)
        .then((res) => res.json())
        .then((data) => {
          setFoodPosts(data);
          setIsNearbyMode(true);
        })
        .catch((err) => console.error('Error fetching nearby posts:', err));
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => queryNearby(pos.coords.latitude, pos.coords.longitude),
        () => queryNearby(27.7172, 85.3240)
      );
    } else {
      queryNearby(27.7172, 85.3240);
    }
  };

  const handleLoginSuccess = (loggedInUser, jwtToken) => {
    setUser(loggedInUser);
    setToken(jwtToken);
    setActivePage('map'); // Redirect to map view after login
  };

  const handleLogout = () => {
    localStorage.removeItem('aaharsetu_token');
    localStorage.removeItem('aaharsetu_user');
    setUser(null);
    setToken(null);
    setActivePage('home'); // Return to landing page on logout
  };

  return (
    <div className="app-container">
      {/* Clean Navigation Bar */}
      <header className="navbar">
        <div
          className="icon-row"
          style={{ cursor: 'pointer' }}
          onClick={() => setActivePage('home')}
        >
          <HeartHandshake size={32} className="icon-mint" />
          <div>
            <h1 className="brand-title">AaharSetu</h1>
            <p className="brand-subtitle">Connecting surplus food with people nearby</p>
          </div>
        </div>

        <div className="nav-actions">
          <button
            className={activePage === 'home' ? 'btn-mint' : 'btn-outline icon-row'}
            onClick={() => setActivePage('home')}
          >
            <Home size={15} />
            Home
          </button>

          <button
            className={activePage === 'map' ? 'btn-mint' : 'btn-outline icon-row'}
            onClick={() => setActivePage('map')}
          >
            Live Map ({foodPosts.length})
          </button>

          {user ? (
            <>
              <span className="icon-row" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                <User size={16} className="icon-mint" />
                {user.name} ({user.role})
              </span>
              <button className="btn-outline icon-row" onClick={handleLogout}>
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="btn-outline icon-row" onClick={() => setIsLoginOpen(true)}>
                <LogIn size={15} />
                Login
              </button>
              <button className="btn-peach" onClick={() => setIsRegisterOpen(true)}>
                <UserPlus size={16} />
                Register
              </button>
            </>
          )}
        </div>
      </header>

      {/* Switch Between Landing Page & Live Map Dashboard */}
      {activePage === 'home' ? (
        <LandingPage
          availableCount={foodPosts.length}
          onExploreMap={() => setActivePage('map')}
          onOpenRegister={() => setIsRegisterOpen(true)}
        />
      ) : (
        <>
          {/* Nearby Filter Bar */}
          <div className="filter-bar">
            <div className="icon-row">
              <LocateFixed size={18} className="icon-peach" />
              <strong>
                {isNearbyMode ? `Showing meals within ${radius} km` : 'Showing all available meals'}
              </strong>
            </div>

            <div className="filter-controls">
              <select
                className="pastel-select"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
              >
                <option value={2}>Within 2 km</option>
                <option value={5}>Within 5 km</option>
                <option value={10}>Within 10 km</option>
                <option value={25}>Within 25 km</option>
              </select>

              <button className="btn-mint" onClick={handleFindNearby}>
                <LocateFixed size={16} />
                Find Near Me
              </button>

              {isNearbyMode && (
                <button className="btn-outline icon-row" onClick={fetchAllFood}>
                  <RotateCcw size={15} />
                  Show All
                </button>
              )}
            </div>
          </div>

          {/* Interactive Map */}
          <FoodMap
            foodPosts={foodPosts}
            selectedPost={selectedPost}
            onSelectPost={setSelectedPost}
          />

          {/* Interactive Food Cards */}
          <h2 className="section-heading">
            Available Donations (Click a card to locate on map)
          </h2>

          {foodPosts.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>
              No meals found within this distance. Try increasing the radius!
            </p>
          ) : (
            <div className="food-grid">
              {foodPosts.map((post) => (
                <div
                  key={post.id}
                  className={`food-card ${selectedPost?.id === post.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPost(post)}
                >
                  <div>
                    <span className="food-tag">{post.quantity}</span>
                    {post.distance !== undefined && (
                      <span className="distance-pill">
                        {Number(post.distance).toFixed(1)} km away
                      </span>
                    )}
                  </div>

                  <h3>{post.food_title}</h3>

                  <p className="icon-row">
                    <MapPin size={16} className="icon-peach" />
                    <span>{post.address}</span>
                  </p>

                  <p className="icon-row">
                    <User size={16} className="icon-mint" />
                    <span>{post.donor_name}</span>
                    <Phone size={14} className="icon-mint" />
                    <span>{post.donor_phone}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Separate Login & Register Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSwitchToLogin={() => {
          setIsRegisterOpen(false);
          setIsLoginOpen(true);
        }}
      />
    </div>
  );
}