import React from 'react';
import { HeartHandshake, MapPin, Utensils, ShieldCheck, ArrowRight, UserPlus } from 'lucide-react';

export default function LandingPage({ onExploreMap, onOpenRegister, availableCount }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">
          <HeartHandshake size={16} />
          Zero Food Waste Community Network
        </div>

        <h1 className="hero-title">
          Turn Surplus Food Into <span>Shared Meals</span> Near You
        </h1>

        <p className="hero-subtitle">
          AaharSetu connects restaurants, event hosts, and households with local NGOs and people in need—using real-time location matching.
        </p>

        <div className="hero-buttons">
          <button className="btn-mint" style={{ padding: '12px 22px', fontSize: '1rem' }} onClick={onExploreMap}>
            Browse {availableCount} Available Meals
            <ArrowRight size={18} />
          </button>

          <button className="btn-peach" style={{ padding: '12px 22px', fontSize: '1rem' }} onClick={onOpenRegister}>
            <UserPlus size={18} />
            Join as Donor or NGO
          </button>
        </div>
      </section>

      {/* How It Works (3 Clear Steps) */}
      <h2 className="section-heading">How AaharSetu Works</h2>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">
            <Utensils size={22} />
          </div>
          <h3>1. Donors Post Surplus Food</h3>
          <p>
            Restaurants, caterers, and individuals register as donors and list fresh extra meals with quantity and pickup details.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <MapPin size={22} />
          </div>
          <h3>2. Recipients Filter Nearby</h3>
          <p>
            NGOs and community volunteers view pins on the live map and filter donations within 2 km to 25 km of their location.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <ShieldCheck size={22} />
          </div>
          <h3>3. Direct & Fast Pickup</h3>
          <p>
            Recipients contact the donor directly using the listed phone number and coordinate a quick, safe food pickup.
          </p>
        </div>
      </div>
    </div>
  );
}