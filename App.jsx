
function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Bloom<span>.</span></h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#flowers">Flowers</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#flowers" className="nav-button">
          Shop Now
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="subtitle">WELCOME TO BLOOM</p>
          <h1>Flowers that make every moment beautiful.</h1>
          <p>
            Fresh flowers, thoughtfully arranged to bring
            happiness, love and beauty into your life.
          </p>
          <a href="#flowers" className="primary-button">
            Explore Flowers
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
            alt="Beautiful pink flower bouquet"
          />
        </div>
      </section>

      {/* Featured Flowers */}
      <section className="flowers" id="flowers">
        <p className="subtitle">OUR COLLECTION</p>
        <h2>Featured Flowers</h2>
        <p>Discover our beautiful collection of fresh flowers.</p>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Bloom</h2>
        <p>
          We believe every flower tells a story.
          Our passion is creating beautiful arrangements
          that make your special moments unforgettable.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>Why Choose Us?</h2>
        <p>Fresh flowers, creative designs and timely delivery.</p>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Let's Make Someone Smile</h2>
        <p>Have questions? We'd love to hear from you.</p>
        <a href="mailto:hello@bloom.com" className="primary-button">
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>Bloom<span>.</span></h2>
        <p>Making the world more beautiful, one flower at a time.</p>
        <p>© 2026 Bloom Flower Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
