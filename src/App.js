import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="navbar">
        <h2>🍽️ Taqi-Bites</h2>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="footer">
        <p>© 2025 Taqi-hBites. All rights reserved.</p>
      </footer>
    </Router>
  );
}

function Home() {
  return (
    <div className="page">
      <section className="hero animate">
        <h1 className="taqi-heading">Welcome to Taqi-Bites</h1>
        <p>Where taste meets tradition</p>
        <button className="btn">Order Now</button>
      </section>

      <section className="highlight animate">
        <h2>Our Story</h2>
        <p>Passionate chefs. Memorable flavors. Since 2000.</p>
      </section>

      <section className="deal-grid animate">
        <div className="deal-card">
          <h3>Lunch Combo</h3>
          <p>Burger + Drink - Rs. 599</p>
        </div>
        <div className="deal-card">
          <h3>Family Feast</h3>
          <p>2 Pizzas + Drinks - Rs. 1399</p>
        </div>
      </section>

      <section className="testimonial animate">
        <h2>What Our Customers Say</h2>
        <blockquote>“Amazing food and ambiance!” – Taqi</blockquote>
        <blockquote>“Highly recommended for families.” – Taqi</blockquote>
      </section>
    </div>
  );
}

function Menu() {
  return (
    <div className="page">
      <section className="menu-section animate">
        <h2>Our Menu</h2>
        <div className="menu-grid">
          <div className="menu-card">
            <h3>Pizza</h3>
            <p>Rs. 800</p>
          </div>
          <div className="menu-card">
            <h3>Burger</h3>
            <p>Rs. 450</p>
          </div>
          <div className="menu-card">
            <h3>Pasta</h3>
            <p>Rs. 600</p>
          </div>
        </div>
      </section>

      <section className="highlight animate">
        <h2>Drinks</h2>
        <p>Fresh juices and beverages available</p>
      </section>

      <section className="gallery animate">
        <h2>Gallery</h2>
        <div className="gallery-grid">
          <img src="https://5.imimg.com/data5/VE/GG/MY-53040683/combo-for-family-28just-499-2f-29.jpg" alt="Food" />
          <img src="https://5.imimg.com/data5/VE/GG/MY-53040683/combo-for-family-28just-499-2f-29.jpg" alt="Pizza" />
          <img src="https://hip2save.com/wp-content/uploads/2020/04/Habit-Burger-Family-Char-Meal.jpg?fit=1200%2C630&strip=all" alt="Burger" />
        </div>
      </section>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <section className="contact-section animate">
        <h2>Contact Us</h2>
        <p>📞 +92 315-1102637</p>
        <p>📧 ghulamtaqi777@gmail.com</p>
      </section>

      <section className="location-section animate">
        <h2>Visit Us</h2>
        <p>Gulshan-e-Hadeed, Karachi</p>
      </section>

      <section className="form-section animate">
        <h2>Book a Table</h2>
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="date" required />
          <button type="submit" className="btn">Book Now</button>
        </form>
      </section>
    </div>
  );
}

export default App;
