import Football from '../assets/football.png'
import logo from '../assets/logo.png'
import { FaWhatsapp, FaDiscord, FaTelegram, FaXTwitter } from 'react-icons/fa6'
function Footer() {
    return (
    <div className="page-wrapper">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
            <div>
          <h1 className="text-3xl pb-4 text-[#FFFFFF]">Stay Ahead of the Game</h1>
          <p className="text-sm text-[#FFFFFFB2] pb-6">
            Get exclusive updates, early access, and insider tips on our platform's launch.
          </p>
        <button className="bg-[#AFFF41] hover:bg-green-600 text-black px-8 py-2 rounded-full text-base">
            Get Started
      </button>
      </div>
        <div className="hero-image-wrapper">
          <img
            src={Football} alt="football stadium" className="hero-image" />
        </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">

        {/* Left — Logo + Socials */}
        <div className="footer-left">
          <div className="footer-logo">
            <img src={logo} alt="Logo" />
          </div>
          <div className="footer-description">
          <div className="footer-socials">
            <a href="#" className="social-icon">
              <FaWhatsapp />
            </a>
            <a href="#" className="social-icon">
              <FaDiscord />
            </a>
            <a href="#" className="social-icon">
              <FaTelegram />
            </a>
            <a href="#" className="social-icon">
              <FaXTwitter />
            </a>
          </div>
        

        {/* Center — Copyright */}
        <div className="footer-center">
          <p className="footer-copy">Copyright © 2025 Straros. All rights reserved.</p>
        </div>

        {/* Right — Email + Back to top */}
        <div className="footer-right">
          <a href="mailto:team@stratos.football" className="footer-email">
            ✉ team@stratos.football
          </a>
        </div>
        </div>
        </div>

      </footer>
    </div>
  );
}

export default Footer;