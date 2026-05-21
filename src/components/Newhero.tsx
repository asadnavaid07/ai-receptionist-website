import React from 'react'
import './newhero.css'

const Newhero = () => {
  return (
    <div className="wallpaper min-h-screen" aria-label="Red abstract  background">
   

      <div className="css-art" aria-hidden="true">
        <span className="red-glow"></span>
        <span className="black-vignette"></span>
        <span className="grain"></span>
        <span className="pin-dust"></span>
        <span className="wave wave-one"></span>
        <span className="wave wave-two"></span>
        <span className="wave wave-three"></span>
        <span className="bottom-fade"></span>
      </div>

      <div className="layout-stage">
        <div className="visual-stack" aria-hidden="true">
          <div className="glow-circle">
            <div className="sound-wave">
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span>
            </div>
          </div>
          <div className="stage">
            <div className="stage">
              <img  className="support-girl" src="/assets/new-hero.webp" alt="" width="462" height="662" />
              <img loading="lazy" className="phone-icon-image" src="/assets/phone-icon-sm.webp" alt="Phone Icon" width="242" height="242" />
              <img loading="lazy" className="character-icon-image" src="/assets/6-sm.webp" alt="Icon" width="210" height="210" />
            </div>
            <div className="ai-receptionist-badge">
              <img loading="lazy" className="ai-badge-custom-icon" src="/assets/qvvqqvq-sm.webp" alt="Icon" width="72" height="72" />
              <span className="ai-badge-copy">
                <span className="ai-badge-title">AI Receptionist</span>
                <span className="ai-badge-status">
                  Online &amp; Ready<span className="ai-badge-dot" aria-hidden="true"></span>
                </span>
              </span>
            </div>
          </div>
        </div>

        <section className="hero-copy" aria-label="AI phone receptionist headline">
          <div className="eyebrow"><span aria-hidden="true"></span>AI PHONE RECEPTIONIST</div>
          <h1>
            <span>World's First</span>
            <strong>Intelligent</strong><br />
            <span>Phone AI That Thinks</span><br />
            <span>Speaks &amp; Acts</span>
          </h1>
          <p>
            Handles inbound &amp; outbound calls, books appointments, qualifies leads, escalates issues and automates
            business workflows <em>24/7.</em>
          </p>
          <div className="website-cta">
            <input
              className="website-input"
              type="text"
              placeholder="Enter your business website"
              aria-label="Enter your business website"
            />
            <button className="website-submit" type="button">
              Get Started <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
          <p className="cta-subtext">In 3 minutes, experience the future of your business.</p>
          <div className="social-proof">
            <div className="avatar-group">
              <img loading="lazy" className="avatar" src="/assets/1-sm.webp" alt="User 1" width="108" height="108" />
              <img loading="lazy" className="avatar" src="/assets/2-sm.webp" alt="User 2" width="108" height="108" />
              <img loading="lazy" className="avatar" src="/assets/3-sm.webp" alt="User 3" width="108" height="108" />
              <img loading="lazy" className="avatar" src="/assets/4-sm.webp" alt="User 4" width="108" height="108" />
              <img loading="lazy" className="avatar" src="/assets/5-sm.webp" alt="User 5" width="108" height="108" />
              <div className="avatar-badge">10k+</div>
            </div>
            <div className="rating-info">
              <div className="proof-text">Trusted By 10000+ Businesses</div>
              <div className="stars-row">
                <span className="stars">★★★★★</span>
                <span className="rating-score">4.9/5</span>
              </div>
            </div>
          </div>

          <div className="features-container">
            <div className="feature-card">
              <div className="icon-wrapper separable-icon-wrapper">
                <span className="moving-element text-element">24/7</span>
              </div>
              <div className="feature-content">
                <h3>24/7 Availability</h3>
                <p>Never miss a call,<br />day or night.</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="icon-wrapper separable-icon-wrapper">
                <svg
                  className="moving-element"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
              </div>
              <div className="feature-content">
                <h3>Instant Response</h3>
                <p>Answers in seconds, not minutes.</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="icon-wrapper separable-icon-wrapper">
                <svg
                  className="moving-element"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div className="feature-content">
                <h3>Smart Bookings</h3>
                <p>Books appointments directly on your calendar.</p>
              </div>
            </div>

            <div className="feature-card">
              <div className="icon-wrapper separable-icon-wrapper">
                <svg
                  className="moving-element"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </div>
              <div className="feature-content">
                <h3>Close More Deals</h3>
                <p>Qualifies leads and closes more deals.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Newhero
