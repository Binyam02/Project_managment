import { useEffect, useRef } from 'react';
import './Landing.css';

export const Landing = () => {
  const navRef = useRef<HTMLElement>(null);

  // Scroll-based nav background & fade-in animations
  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        navRef.current.classList.toggle('scrolled', window.scrollY > 40);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-in-up').forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="landing-page">
      {/* ===================== NAVIGATION ===================== */}
      <nav className="landing-nav" ref={navRef} id="landing-nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">F</div>
            ForexPro
          </a>

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#market">Market</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Reviews</a>
          </div>

          <div className="nav-actions">
            <button className="nav-btn-ghost" id="nav-login-btn">Log In</button>
            <button className="nav-btn-primary" id="nav-signup-btn">Start Free Trial</button>
          </div>

          <button className="nav-mobile-toggle" id="nav-mobile-toggle" aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* ===================== HERO ===================== */}
      <section className="hero-section" id="hero">
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
          <div className="hero-grid-pattern"></div>
        </div>

        <div className="landing-container hero-content">
          <div className="hero-inner">
            {/* Left — Text */}
            <div className="hero-text">
              <div className="landing-badge">
                <span className="badge-dot"></span>
                Live Market Data — Updated Every Second
              </div>

              <h1>
                Trade Smarter with{' '}
                <span className="gradient-text">AI-Powered</span> Forex Analytics
              </h1>

              <p>
                Get real-time signals, deep market insights, and automated risk management.
                Join 12,000+ traders who already trust ForexPro to elevate their strategy.
              </p>

              <div className="hero-cta-group">
                <button className="hero-btn-primary" id="hero-cta-primary">
                  Start Trading Free
                  <span>→</span>
                </button>
                <button className="hero-btn-secondary" id="hero-cta-secondary">
                  <span>▶</span>
                  Watch Demo
                </button>
              </div>

              <div className="hero-social-proof">
                <div className="hero-avatars">
                  <div className="hero-avatar hero-avatar-1">B</div>
                  <div className="hero-avatar hero-avatar-2">S</div>
                  <div className="hero-avatar hero-avatar-3">K</div>
                  <div className="hero-avatar hero-avatar-4">M</div>
                  <div className="hero-avatar hero-avatar-5">+</div>
                </div>
                <div className="hero-social-text">
                  <strong>12,847 traders</strong> already on board
                  <br />
                  ⭐ 4.9/5 average rating
                </div>
              </div>
            </div>

            {/* Right — Dashboard Mock */}
            <div className="hero-visual">
              {/* Floating card — profit */}
              <div className="hero-float-card hero-float-card-1">
                <div className="float-card-row">
                  <div className="float-card-icon green">↑</div>
                  <div>
                    <div className="float-card-text">Today's Profit</div>
                    <div className="float-card-value" style={{ color: '#10b981' }}>+$2,847.50</div>
                  </div>
                </div>
              </div>

              {/* Floating card — signal */}
              <div className="hero-float-card hero-float-card-2">
                <div className="float-card-row">
                  <div className="float-card-icon gold">⚡</div>
                  <div>
                    <div className="float-card-text">New Signal</div>
                    <div className="float-card-value">EUR/USD Buy</div>
                  </div>
                </div>
              </div>

              <div className="hero-dashboard-mock">
                <div className="mock-header">
                  <div className="mock-dot mock-dot-red"></div>
                  <div className="mock-dot mock-dot-yellow"></div>
                  <div className="mock-dot mock-dot-green"></div>
                </div>

                <div className="mock-chart-area">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div className="mock-bar" key={i}></div>
                  ))}
                </div>

                <div className="mock-stats-row">
                  <div className="mock-stat">
                    <div className="mock-stat-label">Win Rate</div>
                    <div className="mock-stat-value">87.3%</div>
                    <div className="mock-stat-change up">↑ 4.2%</div>
                  </div>
                  <div className="mock-stat">
                    <div className="mock-stat-label">Open Trades</div>
                    <div className="mock-stat-value">12</div>
                    <div className="mock-stat-change up">+3 new</div>
                  </div>
                  <div className="mock-stat">
                    <div className="mock-stat-label">Portfolio</div>
                    <div className="mock-stat-value">$48.2K</div>
                    <div className="mock-stat-change up">↑ 12.8%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TRUSTED BY ===================== */}
      <section className="trusted-section fade-in-up">
        <div className="landing-container">
          <div className="trusted-label">Trusted by traders at leading firms worldwide</div>
          <div className="trusted-logos">
            <div className="trusted-logo"><span className="trusted-logo-icon">📊</span> MetaTrader</div>
            <div className="trusted-logo"><span className="trusted-logo-icon">💎</span> Goldman Sachs</div>
            <div className="trusted-logo"><span className="trusted-logo-icon">🏦</span> JP Morgan</div>
            <div className="trusted-logo"><span className="trusted-logo-icon">📈</span> Bloomberg</div>
            <div className="trusted-logo"><span className="trusted-logo-icon">🌐</span> Citadel</div>
          </div>
        </div>
      </section>

      {/* ===================== FEATURES ===================== */}
      <section className="features-section" id="features">
        <div className="hero-orb" style={{ position: 'absolute' }}></div>
        <div className="landing-container">
          <div className="section-header fade-in-up">
            <div className="section-label">Features</div>
            <h2 className="section-title">Everything you need to <span className="gradient-text">dominate the market</span></h2>
            <p className="section-subtitle">
              Our platform combines cutting-edge AI with institutional-grade tools to give you the ultimate trading edge.
            </p>
          </div>

          <div className="features-grid">
            {[
              {
                icon: '🤖',
                color: 'purple',
                title: 'AI Signal Engine',
                desc: 'Machine learning models analyze millions of data points to deliver high-probability trade signals in real-time.',
              },
              {
                icon: '📊',
                color: 'cyan',
                title: 'Advanced Charting',
                desc: 'Professional-grade charts with 50+ technical indicators, drawing tools, and multi-timeframe analysis.',
              },
              {
                icon: '🛡️',
                color: 'green',
                title: 'Risk Management',
                desc: 'Automated stop-loss, take-profit, and position sizing. Never risk more than your strategy allows.',
              },
              {
                icon: '⚡',
                color: 'gold',
                title: 'Lightning Execution',
                desc: 'Ultra-low latency order execution with direct market access to 100+ forex pairs globally.',
              },
              {
                icon: '🔔',
                color: 'pink',
                title: 'Smart Alerts',
                desc: 'Custom price alerts, pattern detection notifications, and economic calendar integration.',
              },
              {
                icon: '📱',
                color: 'blue',
                title: 'Trade Anywhere',
                desc: 'Full-featured mobile app with push notifications. Manage your portfolio from anywhere in the world.',
              },
            ].map((feat, i) => (
              <div className="feature-card fade-in-up" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className={`feature-icon ${feat.color}`}>{feat.icon}</div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== LIVE MARKET TICKER ===================== */}
      <section className="ticker-section fade-in-up" id="market">
        <div className="landing-container">
          <div className="section-header">
            <div className="section-label">Live Market</div>
            <h2 className="section-title">Real-time <span className="gradient-text">Market Pulse</span></h2>
            <p className="section-subtitle">Track the world's most-traded currency pairs with live pricing and trend indicators.</p>
          </div>

          <div className="ticker-grid">
            {[
              { pair: 'EUR/USD', flag: '🇪🇺🇺🇸', price: '1.0847', change: '+0.32%', up: true, bars: [60,75,45,80,90,55,70,85] },
              { pair: 'GBP/USD', flag: '🇬🇧🇺🇸', price: '1.2634', change: '+0.18%', up: true, bars: [50,65,70,55,80,60,75,90] },
              { pair: 'USD/JPY', flag: '🇺🇸🇯🇵', price: '149.82', change: '-0.45%', up: false, bars: [85,70,60,75,50,65,45,55] },
              { pair: 'AUD/USD', flag: '🇦🇺🇺🇸', price: '0.6523', change: '+0.67%', up: true, bars: [40,55,65,50,75,80,70,95] },
            ].map((ticker, i) => (
              <div className="ticker-card" key={i}>
                <div className="ticker-pair">
                  <span className="ticker-name">{ticker.pair}</span>
                  <span className="ticker-flag">{ticker.flag}</span>
                </div>
                <div className="ticker-price">{ticker.price}</div>
                <span className={`ticker-change ${ticker.up ? 'up' : 'down'}`}>
                  {ticker.up ? '▲' : '▼'} {ticker.change}
                </span>
                <div className="ticker-sparkline">
                  {ticker.bars.map((h, j) => (
                    <div
                      className={`sparkline-bar ${ticker.up ? 'green' : 'red'}`}
                      key={j}
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="how-section fade-in-up" id="how-it-works">
        <div className="landing-container">
          <div className="section-header">
            <div className="section-label">How It Works</div>
            <h2 className="section-title">Start trading in <span className="gradient-text">3 simple steps</span></h2>
            <p className="section-subtitle">No complex setup. No steep learning curve. Just connect, configure, and profit.</p>
          </div>

          <div className="how-grid">
            {[
              { num: '1', title: 'Create Your Account', desc: 'Sign up in under 2 minutes. No credit card required. Get instant access to all basic features.' },
              { num: '2', title: 'Configure Your Strategy', desc: 'Choose from pre-built strategies or customize your own. Set your risk tolerance and preferred pairs.' },
              { num: '3', title: 'Start Earning', desc: 'Receive AI-powered signals, execute trades with one click, and watch your portfolio grow.' },
            ].map((step, i) => (
              <div className="how-step" key={i}>
                <div className="how-step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PRICING ===================== */}
      <section className="pricing-section fade-in-up" id="pricing">
        <div className="landing-container">
          <div className="section-header">
            <div className="section-label">Pricing</div>
            <h2 className="section-title">Plans that <span className="gradient-text">scale with you</span></h2>
            <p className="section-subtitle">Start free and upgrade as your trading grows. No hidden fees, cancel anytime.</p>
          </div>

          <div className="pricing-grid">
            {/* Starter */}
            <div className="pricing-card">
              <div className="pricing-name">Starter</div>
              <div className="pricing-desc">Perfect for beginners exploring forex trading.</div>
              <div className="pricing-price">
                <span className="pricing-amount">$0</span>
                <span className="pricing-period">/ month</span>
              </div>
              <ul className="pricing-features">
                <li><span className="pricing-check">✓</span> 5 AI signals per day</li>
                <li><span className="pricing-check">✓</span> Basic charting tools</li>
                <li><span className="pricing-check">✓</span> 3 currency pairs</li>
                <li><span className="pricing-check">✓</span> Community access</li>
                <li><span className="pricing-check">✓</span> Email support</li>
              </ul>
              <button className="pricing-btn pricing-btn-outline" id="pricing-starter-btn">Get Started Free</button>
            </div>

            {/* Pro — Popular */}
            <div className="pricing-card popular">
              <div className="pricing-popular-badge">Most Popular</div>
              <div className="pricing-name">Professional</div>
              <div className="pricing-desc">For serious traders who want an edge.</div>
              <div className="pricing-price">
                <span className="pricing-amount">$49</span>
                <span className="pricing-period">/ month</span>
              </div>
              <ul className="pricing-features">
                <li><span className="pricing-check">✓</span> Unlimited AI signals</li>
                <li><span className="pricing-check">✓</span> Advanced charting suite</li>
                <li><span className="pricing-check">✓</span> All currency pairs</li>
                <li><span className="pricing-check">✓</span> Risk management tools</li>
                <li><span className="pricing-check">✓</span> Priority support</li>
                <li><span className="pricing-check">✓</span> Custom alerts</li>
              </ul>
              <button className="pricing-btn pricing-btn-primary" id="pricing-pro-btn">Start 14-Day Trial</button>
            </div>

            {/* Enterprise */}
            <div className="pricing-card">
              <div className="pricing-name">Enterprise</div>
              <div className="pricing-desc">For funds and professional trading desks.</div>
              <div className="pricing-price">
                <span className="pricing-amount">$199</span>
                <span className="pricing-period">/ month</span>
              </div>
              <ul className="pricing-features">
                <li><span className="pricing-check">✓</span> Everything in Pro</li>
                <li><span className="pricing-check">✓</span> API access</li>
                <li><span className="pricing-check">✓</span> White-label options</li>
                <li><span className="pricing-check">✓</span> Dedicated account manager</li>
                <li><span className="pricing-check">✓</span> Custom integrations</li>
                <li><span className="pricing-check">✓</span> SLA guarantee</li>
              </ul>
              <button className="pricing-btn pricing-btn-outline" id="pricing-enterprise-btn">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="testimonials-section fade-in-up" id="testimonials">
        <div className="landing-container">
          <div className="section-header">
            <div className="section-label">Testimonials</div>
            <h2 className="section-title">Loved by <span className="gradient-text">traders worldwide</span></h2>
            <p className="section-subtitle">Don't take our word for it. Here's what our community has to say.</p>
          </div>

          <div className="testimonials-grid">
            {[
              {
                text: "ForexPro's AI signals have completely transformed my trading. I went from breaking even to consistently profitable in just 3 months.",
                name: 'Sarah Chen',
                role: 'Day Trader, Singapore',
                avatar: 'SC',
                cls: 't1',
              },
              {
                text: "The risk management tools alone are worth the subscription. I sleep peacefully knowing my positions are protected with smart stop-losses.",
                name: 'Marcus Williams',
                role: 'Swing Trader, London',
                avatar: 'MW',
                cls: 't2',
              },
              {
                text: "As a hedge fund analyst, I need institutional-grade data. ForexPro delivers Bloomberg-level insights at a fraction of the cost.",
                name: 'Aisha Patel',
                role: 'Fund Analyst, Dubai',
                avatar: 'AP',
                cls: 't3',
              },
            ].map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className={`testimonial-avatar ${t.cls}`}>{t.avatar}</div>
                  <div className="testimonial-info">
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="cta-section fade-in-up">
        <div className="landing-container">
          <div className="cta-card">
            <h2>Ready to <span className="gradient-text">elevate your trading?</span></h2>
            <p>Join 12,000+ traders who are already using AI-powered insights to maximize their profits.</p>
            <div className="cta-buttons">
              <button className="hero-btn-primary" id="cta-start-btn">
                Start Trading Free
                <span>→</span>
              </button>
              <button className="hero-btn-secondary" id="cta-demo-btn">
                Schedule a Demo
              </button>
            </div>
            <p className="cta-note">No credit card required · Free 14-day trial · Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="nav-logo">
                <div className="nav-logo-icon">F</div>
                ForexPro
              </a>
              <p>AI-powered forex analytics platform trusted by 12,000+ traders worldwide. Trade smarter, not harder.</p>
            </div>

            <div className="footer-column">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#">API Docs</a>
              <a href="#">Integrations</a>
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
              <a href="#">Press Kit</a>
            </div>

            <div className="footer-column">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Community</a>
              <a href="#">Status</a>
              <a href="#">Contact</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 ForexPro. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
