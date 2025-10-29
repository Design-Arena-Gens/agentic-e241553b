'use client';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>Transform Your Life in 30 Days</h1>
          <p>
            Discover the proven strategies used by thousands to achieve their goals,
            boost productivity, and unlock their full potential.
          </p>
          <button className="cta-button" onClick={() => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          }}>
            Get Instant Access Now
          </button>
          <div className="price">
            <span className="old-price">$97</span>
            <span>$47</span>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>What You'll Learn</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>📚 Comprehensive Guide</h3>
              <p>
                Over 200 pages of actionable content, case studies, and real-world
                examples that you can implement immediately.
              </p>
            </div>
            <div className="feature-card">
              <h3>⚡ Proven Strategies</h3>
              <p>
                Step-by-step frameworks tested by thousands of successful individuals
                across various industries and backgrounds.
              </p>
            </div>
            <div className="feature-card">
              <h3>🎯 Practical Tools</h3>
              <p>
                Downloadable templates, worksheets, and checklists to help you track
                progress and stay accountable.
              </p>
            </div>
            <div className="feature-card">
              <h3>💡 Expert Insights</h3>
              <p>
                Learn from industry leaders and discover the secrets that separate
                top performers from everyone else.
              </p>
            </div>
            <div className="feature-card">
              <h3>🚀 Quick Wins</h3>
              <p>
                Start seeing results within the first week with our quick-start guide
                and early-stage strategies.
              </p>
            </div>
            <div className="feature-card">
              <h3>🔄 Lifetime Updates</h3>
              <p>
                Get free access to all future updates and bonus content as we
                continue to expand this resource.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2>What Readers Are Saying</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>
                "This ebook completely changed my perspective. Within two weeks, I had
                implemented three major strategies that doubled my productivity!"
              </p>
              <div className="testimonial-author">- Sarah Johnson</div>
            </div>
            <div className="testimonial-card">
              <p>
                "I've read dozens of self-help books, but this one actually delivers.
                The practical approach makes all the difference."
              </p>
              <div className="testimonial-author">- Michael Chen</div>
            </div>
            <div className="testimonial-card">
              <p>
                "Best investment I've made this year. The templates alone are worth
                more than the asking price. Highly recommended!"
              </p>
              <div className="testimonial-author">- Emily Rodriguez</div>
            </div>
          </div>
        </div>
      </section>

      <section className="guarantee">
        <div className="container">
          <h2>30-Day Money-Back Guarantee</h2>
          <p>
            We're so confident you'll love this ebook that we offer a no-questions-asked
            30-day money-back guarantee. If you're not completely satisfied, simply send
            us an email and we'll refund your purchase immediately.
          </p>
          <button className="cta-button" onClick={() => {
            alert('Thank you for your interest! In a production environment, this would redirect to a secure payment page.');
          }}>
            Start Your Journey Today - Only $47
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Your Ebook. All rights reserved.</p>
          <p style={{ marginTop: '10px', opacity: 0.8 }}>
            Privacy Policy | Terms of Service | Contact Us
          </p>
        </div>
      </footer>
    </main>
  );
}
