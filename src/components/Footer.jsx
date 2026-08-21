import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';

export default function Footer(){
  return <footer className="footer">
    <div className="container footer-grid">
      <div>
        <div className="footer-logo">DRAGON</div>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Find, follow, like, share.</p>
        <div className="socials"><Facebook size={18}/><Instagram size={18}/><MessageCircle size={18}/><Linkedin size={18}/></div>
      </div>
      <div><h4>Company</h4><a href="/">Home</a><a href="/about">About Us</a><a href="#blog">Latest Blog</a><a href="#contact">Contact Us</a><a href="#privacy">Privacy & Policy</a></div>
      <div><h4>Services</h4><a href="/services">Digital Marketing</a><a href="/services">Paid Audit</a><a href="/services">Google Ads</a><a href="/services">Content & Web Marketing</a><a href="/services">SEO</a></div>
    </div>
  </footer>
}
