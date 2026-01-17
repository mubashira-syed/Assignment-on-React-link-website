

import React, { useState } from 'react';
import './Footer.css';

const Footerbb = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log(`Subscribed email: ${email}`);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { name: 'Shop All', url: '#' },
    { name: 'New Arrivals', url: '#' },
    { name: 'Best Sellers', url: '#' },
    { name: 'Men', url: '#' },
    { name: 'Women', url: '#' },
    { name: 'Accessories', url: '#' },
  ];

  const companyLinks = [
    { name: 'About Us', url: '#' },
    { name: 'Careers', url: '#' },
    { name: 'Sustainability', url: '#' },
    { name: 'Press', url: '#' },
    { name: 'Store Locator', url: '#' },
  ];

  const supportLinks = [
    { name: 'Contact Us', url: '#' },
    { name: 'FAQs', url: '#' },
    { name: 'Shipping & Returns', url: '#' },
    { name: 'Size Guide', url: '#' },
    { name: 'Privacy Policy', url: '#' },
    { name: 'Terms of Service', url: '#' },
  ];

  // SVG Social Icons
  const socialIcons = [
    {
      name: 'Instagram',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      url: '#'
    },
    {
      name: 'Facebook',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      url: '#'
    },
    {
      name: 'Twitter',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
      url: '#'
    },
    {
      name: 'Pinterest',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
        </svg>
      ),
      url: '#'
    },
    {
      name: 'TikTok',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      ),
      url: '#'
    },
    {
      name: 'YouTube',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      url: '#'
    }
  ];

  // Payment Method Icons
  const paymentIcons = [
    {
      name: 'Visa',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M9.112 8.262L6.002 15.745h2.64l.56-1.296h2.752l.336 1.296h2.472l-2.256-7.483H9.112zm1.36 4.336l.768-2.144.768 2.144h-1.536zm7.777-4.336l-1.6 7.483h2.352l1.6-7.483h-2.352z"/>
          <path d="M0 4.002v15.996h24V4.002H0zm1.8 1.8h20.4v12.4H1.8V5.802z"/>
        </svg>
      )
    },
    {
      name: 'Mastercard',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <circle cx="9" cy="12" r="5"/>
          <circle cx="15" cy="12" r="5"/>
          <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/>
        </svg>
      )
    },
    {
      name: 'Amex',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 4v16h24V4H0zm1.8 1.8h20.4v12.4H1.8V5.8z"/>
          <path d="M5.4 9.8h1.6v1.6h2.4V9.8h1.6v4.4h-1.6v-1.6H7v1.6H5.4V9.8zm7.2 0h2.8c.4 0 .8.2 1 .6.2.4.2.8 0 1.2l1.2 2.6h-1.8l-.8-1.8h-.8v1.8h-1.6V9.8zm1.6 1.6v.8h1.2c.2 0 .4-.2.4-.4s-.2-.4-.4-.4h-1.2zm4.6-1.6h1.6l1.2 2 1.2-2h1.6v4.4h-1.6v-2.2l-1.2 2.2h-1.2l-1.2-2.2v2.2h-1.6V9.8z"/>
        </svg>
      )
    },
    {
      name: 'PayPal',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M7.076 9.168c-.114 1.043-.02 2.055.293 2.944.307.882.84 1.61 1.54 2.148.692.532 1.53.868 2.443.968 1.182.13 2.294-.103 3.25-.68.955-.578 1.726-1.494 2.244-2.676.503-1.15.732-2.518.658-4.024h-4.232c-.138 0-.255.1-.283.235l-.45 2.16-.07.336c-.028.135-.145.235-.283.235h-2.388zm9.705-2.004c.2-1.003.01-1.893-.534-2.577-.543-.683-1.372-1.089-2.374-1.174h-5.61c-.33 0-.61.24-.66.565L5.754 15.19c-.05.325.18.63.51.63h3.047l.734-3.52-.022.095c.048-.23.235-.405.464-.405h1.88c3.72 0 6.638-1.52 7.434-6.007z"/>
        </svg>
      )
    },
    {
      name: 'Apple Pay',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 12.945c-.01 1.58-.72 2.88-2.12 3.8-.91.6-1.98.97-3.07 1.01-.86.03-1.13-.24-1.5-.26-.38-.02-.65.14-1.05.25-.39.11-.8.22-1.27.22-.5 0-1.04-.11-1.59-.34-1.15-.48-2.06-1.37-2.61-2.51-.6-1.24-.75-2.67-.44-4.02.31-1.35 1.05-2.49 2.12-3.27.86-.62 1.89-.98 2.94-1.04.87-.06 1.17.23 1.54.25.37.02.64-.14 1.04-.25.39-.11.79-.22 1.27-.22.41 0 .84.09 1.27.25.89.33 1.61.93 2.08 1.73-1.73 1.03-1.46 3.04-.33 3.95.67.55 1.52.82 2.4.82.16 0 .32-.01.48-.03.19-.02.38-.04.57-.04.3 0 .57.09.79.26.22.17.4.4.52.67.12.27.18.57.18.89 0 .32-.06.62-.18.89-.12.27-.3.5-.52.67-.22.17-.49.26-.79.26-.19 0-.38-.02-.57-.04-.16-.02-.32-.03-.48-.03-.88 0-1.73.27-2.4.82-.76.62-1.18 1.54-1.18 2.55 0 1.01.42 1.93 1.18 2.55.67.55 1.52.82 2.4.82.16 0 .32-.01.48-.03.19-.02.38-.04.57-.04.3 0 .57.09.79.26.22.17.4.4.52.67.12.27.18.57.18.89 0 .32-.06.62-.18.89-.12.27-.3.5-.52.67-.22.17-.49.26-.79.26-.19 0-.38-.02-.57-.04-.16-.02-.32-.03-.48-.03-.88 0-1.73.27-2.4.82-1.13.91-1.86 2.11-2.12 3.46-.26 1.35-.04 2.78.61 4.02.65 1.24 1.67 2.23 2.94 2.87 1.27.64 2.69.89 4.12.72 1.43-.17 2.74-.81 3.77-1.82 1.03-1.01 1.72-2.33 1.98-3.76.26-1.43.08-2.9-.52-4.24-.6-1.34-1.61-2.4-2.9-3.11-1.3-.71-2.81-1.01-4.34-.88-.15.01-.29.03-.44.04-.15.01-.29.02-.44.02-.3 0-.57-.09-.79-.26-.22-.17-.4-.4-.52-.67-.12-.27-.18-.57-.18-.89 0-.32.06-.62.18-.89.12-.27.3-.5.52-.67.22-.17.49-.26.79-.26.15 0 .29.01.44.02.15.01.29.03.44.04 1.53.13 2.96-.17 4.2-.87 1.24-.7 2.22-1.77 2.81-3.11.59-1.34.76-2.82.51-4.27-.25-1.45-.95-2.78-1.99-3.8-1.04-1.02-2.36-1.67-3.79-1.85-1.43-.18-2.86.07-4.13.71-1.27.64-2.29 1.63-2.94 2.87-.65 1.24-.87 2.67-.61 4.02.26 1.35.99 2.55 2.12 3.46.67.55 1.52.82 2.4.82.16 0 .32-.01.48-.03.19-.02.38-.04.57-.04.3 0 .57.09.79.26.22.17.4.4.52.67.12.27.18.57.18.89 0 .32-.06.62-.18.89-.12.27-.3.5-.52.67-.22.17-.49.26-.79.26-.19 0-.38-.02-.57-.04-.16-.02-.32-.03-.48-.03-.88 0-1.73.27-2.4.82-1.13.91-1.86 2.11-2.12 3.46-.26 1.35-.04 2.78.61 4.02.65 1.24 1.67 2.23 2.94 2.87 1.27.64 2.69.89 4.12.72 1.43-.17 2.74-.81 3.77-1.82 1.03-1.01 1.72-2.33 1.98-3.76.26-1.43.08-2.9-.52-4.24-.6-1.34-1.61-2.4-2.9-3.11-1.3-.71-2.81-1.01-4.34-.88z"/>
        </svg>
      )
    }
  ];

  // Contact Icons as SVGs
  const contactIcons = {
    email: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
    phone: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
      </svg>
    ),
    location: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    )
  };

  return (
    <footer className="clothing-footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>STAY IN THE KNOW</h3>
              <p>Subscribe to our newsletter for exclusive deals, style tips, and early access to new collections.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="subscribe-btn">
                  {subscribed ? 'THANK YOU!' : 'SUBSCRIBE'}
                </button>
              </div>
              {subscribed && (
                <p className="success-message">You've been successfully subscribed to our newsletter!</p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-column brand-column">
              <div className="footer-logo">SAADI<span></span></div>
              <p className="brand-tagline">Elevating everyday style with sustainable fashion.</p>
              <div className="social-links">
                {socialIcons.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="social-icon"
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                  >
                    {social.svg}
                  </a>
                ))}
              </div>
            </div>
             <h4>SHOP</h4>
            {/* Quick Links Column
            <div className="footer-column" >
              <h4>SHOP</h4>
              <ul>
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.url}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div> */}
             <h4>COMPANY</h4>
            {/* Company Column
            <div className="footer-column">
              <h4>COMPANY</h4>
              <ul>
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.url}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div> */}
<h4>SUPPORT</h4>
            {/* Support Column
            <div className="footer-column">
              <h4>SUPPORT</h4>
              <ul>
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.url}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div> */}

            Contact Column
            <div className="footer-column">
              <h4>CONTACT</h4>
              <div className="contact-info">
                <p>
                  <span className="contact-icon">{contactIcons.email}</span>
                  hello@saadi.com.com
                </p>
                <p>
                  <span className="contact-icon">{contactIcons.phone}</span>
                  1-800-SAADI
                </p>
                <p>
                  <span className="contact-icon">{contactIcons.location}</span>
                  123 Fashion Ave, Karachi, Sindh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              &copy; {new Date().getFullYear()} STYLEHUB. All rights reserved.
            </div>
            <div className="payment-methods">
              {paymentIcons.map((method, index) => (
                <div key={index} className="payment-icon" title={method.name}>
                  {method.svg}
                </div>
              ))}
            </div>
            <div className="footer-Links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footerbb;


// function Footerbb() {
//   return (
//     <div>Footer</div>
//   )
// }

// export default Footerbb
