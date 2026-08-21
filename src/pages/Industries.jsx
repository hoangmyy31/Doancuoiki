import Layout from '../components/Layout';
import Hero from '../components/Hero';
import ContactCard from '../components/ContactCard';
import WhyChoose from '../components/WhyChoose';
import hero from '../assets/industries-hero.png';
import guide from '../assets/industries-guide.png';
import why from '../assets/why-choose.png';
import { Cloud, Building2, ShoppingCart } from 'lucide-react';

export default function Industries(){return <Layout>
  <div className="inner-page industries-page">
    <Hero className="inner-hero" title="Industries & Expertise" description="A specialist lead generation agency that guides you along the whole road to growth. We help a wide range of B2B, SaaS, and E-commerce clients optimizing and maximizing their digital marketing. We generate unlimited leads for your business using a proven and unique strategy." image={hero} button={null}/>

    <section className="expertise industries-expertise"><div className="container"><h2 className="text-center">Our industries & expertise</h2><div className="industry-grid">
      <article><Cloud size={42}/><h3>SaaS</h3><p>We help a wide range of SaaS companies growing their lead generation online.</p></article>
      <article><Building2 size={42}/><h3>B2B</h3><p>Professional funnel, advertising optimized for generating leads for B2B.</p></article>
      <article><ShoppingCart size={42}/><h3>E-Commerce</h3><p>Grow your Ecommerce company and let us help you scale and convert more customers.</p></article>
    </div></div></section>

    <section className="consultation-strip"><div className="container text-center"><h2>Get a free digital marketing consultation</h2><p>Book a free 30-minute consultation with one of our experts. Absolutely no pressure, just a friendly rundown and some great advice.</p><a className="btn" href="#contact">Yes, I would like some advice</a></div></section>

    <section className="guide-section"><div className="container guide-grid"><div className="guide-art"><img src={guide} alt="Editorial guide preview"/></div><div className="guide-copy"><h2>Get a FREE complete editorial guide<br/>for social media growth</h2><p>Download your guide filled with clear, actionable tips on how your company can create successful organic content on social media. You’ll find useful statistics as well as real-life examples and insights based on our own experiences as a social media agency.</p><button className="btn">Download Now</button></div></div></section>

    <section className="contact-zone"><ContactCard/></section>

    <section className="trusted"><div className="container"><p>Trusted by companies around the world</p><div className="logos"><b>TP</b><span>daCode</span><span>Omni</span><span>TakEntreprenören</span><span>HYOMATIC</span></div></div></section>

    <WhyChoose image={why}/>
  </div>
</Layout>}
