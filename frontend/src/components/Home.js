import React from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  Star, 
  Clock, 
  MapPin, 
  Utensils, 
  Hotel, 
  Sparkles,
  Calendar,
  Users,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';
import ChatBot from './ChatBot';
import {
  parkInfo,
  tickets,
  attractions,
  shows,
  dining,
  accommodations,
  testimonials,
  parkHours
} from '../mock';

const Home = () => {
  const springConfig = {
    type: 'spring',
    damping: 80,
    stiffness: 400,
    mass: 1
  };

  return (
    <div className="home-container">
      {/* Header */}
      <motion.header 
        className="header"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={springConfig}
      >
        <div className="header-content">
          <div className="logo">
            <Sparkles size={32} />
            <span className="logo-text">{parkInfo.name}</span>
          </div>
          <nav className="nav">
            <a href="#tickets" className="nav-link">Tickets</a>
            <a href="#attractions" className="nav-link">Attractions</a>
            <a href="#shows" className="nav-link">Shows</a>
            <a href="#dining" className="nav-link">Dining</a>
            <a href="#stay" className="nav-link">Stay</a>
            <button className="btn-primary-header">Visit Now</button>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background" style={{ backgroundImage: `url(${parkInfo.heroImage})` }}>
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springConfig, delay: 0.2 }}
          >
            <h1 className="hero-title">{parkInfo.name}</h1>
            <p className="hero-subtitle">{parkInfo.tagline}</p>
            <div className="hero-buttons">
              <motion.button 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Tickets
              </motion.button>
              <motion.button 
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Park
              </motion.button>
            </div>
          </motion.div>
          <motion.div 
            className="hero-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="hero-info-item">
              <Clock size={20} />
              <span>{parkHours.mainPark}</span>
            </div>
            <div className="hero-info-item">
              <MapPin size={20} />
              <span>Open Daily</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tickets Section */}
      <section id="tickets" className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <Ticket className="section-icon" size={40} />
            <h2 className="section-title">Tickets & Pricing</h2>
            <p className="section-subtitle">Choose the perfect pass for your adventure</p>
          </motion.div>

          <div className="tickets-grid">
            {tickets.map((ticket, index) => (
              <motion.div
                key={ticket.id}
                className={`ticket-card ${ticket.popular ? 'popular' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                {ticket.popular && <div className="popular-badge">Popular</div>}
                <h3 className="ticket-name">{ticket.name}</h3>
                <div className="ticket-age">{ticket.age}</div>
                <div className="ticket-price">${ticket.price}</div>
                <p className="ticket-description">{ticket.description}</p>
                <motion.button 
                  className="btn-small"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Select
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Attractions Section */}
      <section id="attractions" className="section section-alt">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <Star className="section-icon" size={40} />
            <h2 className="section-title">Rides & Attractions</h2>
            <p className="section-subtitle">Adventure awaits for every age and thrill level</p>
          </motion.div>

          <div className="attractions-container">
            {attractions.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                className="attraction-category"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: catIndex * 0.15 }}
              >
                <h3 className="category-title">{category.category}</h3>
                <div className="rides-grid">
                  {category.rides.map((ride, rideIndex) => (
                    <motion.div
                      key={rideIndex}
                      className="ride-card"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h4 className="ride-name">{ride.name}</h4>
                      <p className="ride-description">{ride.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shows Section */}
      <section id="shows" className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <Calendar className="section-icon" size={40} />
            <h2 className="section-title">Shows & Events</h2>
            <p className="section-subtitle">Don't miss our spectacular entertainment</p>
          </motion.div>

          <div className="shows-grid">
            {shows.map((show, index) => (
              <motion.div
                key={index}
                className="show-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Sparkles className="show-icon" size={32} />
                <h3 className="show-name">{show.name}</h3>
                <p className="show-time">{show.time}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Section */}
      <section id="dining" className="section section-alt">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <Utensils className="section-icon" size={40} />
            <h2 className="section-title">Dining Options</h2>
            <p className="section-subtitle">Delicious meals for every taste</p>
          </motion.div>

          <div className="dining-grid">
            {dining.map((restaurant, index) => (
              <motion.div
                key={index}
                className="dining-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="dining-type">{restaurant.type}</div>
                <h3 className="dining-name">{restaurant.name}</h3>
                <p className="dining-description">{restaurant.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodations Section */}
      <section id="stay" className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <Hotel className="section-icon" size={40} />
            <h2 className="section-title">Where to Stay</h2>
            <p className="section-subtitle">Comfortable accommodations near the magic</p>
          </motion.div>

          <div className="accommodations-grid">
            {accommodations.map((hotel, index) => (
              <motion.div
                key={index}
                className="hotel-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: 0.2 }}
              >
                <div className="hotel-header">
                  <h3 className="hotel-name">{hotel.name}</h3>
                  <span className="hotel-subtitle">{hotel.subtitle}</span>
                </div>
                <div className="hotel-rooms">
                  {hotel.rooms.map((room, roomIndex) => (
                    <div key={roomIndex} className="room-option">
                      <span className="room-type">{room.type}</span>
                      <span className="room-price">${room.price}/night</span>
                      <span className="room-capacity">{room.capacity}</span>
                    </div>
                  ))}
                </div>
                <p className="hotel-features">{hotel.features}</p>
                <motion.button 
                  className="btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Now
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section section-alt">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <Users className="section-icon" size={40} />
            <h2 className="section-title">What Visitors Say</h2>
            <p className="section-subtitle">Real experiences from real families</p>
          </motion.div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...springConfig, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#008055" color="#008055" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">- {testimonial.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={springConfig}
          >
            <h2 className="cta-title">Ready for Your Adventure?</h2>
            <p className="cta-subtitle">Join thousands of happy visitors at WonderWorld!</p>
            <motion.button 
              className="btn-primary btn-large"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Your Tickets Now
              <ChevronRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <Sparkles size={28} />
                <span className="footer-logo-text">WonderWorld</span>
              </div>
              <p className="footer-tagline">{parkInfo.tagline}</p>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#tickets">Tickets</a></li>
                <li><a href="#attractions">Attractions</a></li>
                <li><a href="#shows">Shows</a></li>
                <li><a href="#dining">Dining</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Information</h4>
              <ul className="footer-links">
                <li><a href="#">Park Hours</a></li>
                <li><a href="#">Safety Guidelines</a></li>
                <li><a href="#">Accessibility</a></li>
                <li><a href="#">FAQ</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-contact">
                <li>
                  <Phone size={16} />
                  <span>1-800-WONDER</span>
                </li>
                <li>
                  <Mail size={16} />
                  <span>info@wonderworld.com</span>
                </li>
                <li>
                  <MapPin size={16} />
                  <span>123 Adventure Blvd</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 WonderWorld. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
};

export default Home;