import Layout from '../components/Layout';
import Hero from '../components/Hero';
import ContactCard from '../components/ContactCard';
import WhyChoose from '../components/WhyChoose';
import hero from '../assets/services-hero.png';
import why from '../assets/why-choose.png';
import { Megaphone, Search, FileText, Rocket } from 'lucide-react';

const services=[
  ['Facebook Marketing','Facebook Marketing is a simple, yet powerful marketing platform that allows businesses to market their products and services directly to users. Facebook social media marketing is a great way of prospecting new potential clients and maintaining a continuous flow of returning customers.',Megaphone],
  ['Google Marketing','Google gets over 3.5 billion searches per day and with Google Ads you increase your visibility significantly. It is the platform that allows you to create relatively traffic and good fit customers to your business when they are searching for products and services.',Megaphone],
  ['Search Engine Optimization','Search engine optimization is the process behind the ranking your website easy to find. Our SEO experts will help you rank higher in search engines and drive more traffic to your site organically.',Rocket],
  ['Web Content','Are you ready to convert, update or create your site? Perhaps you are adding functionality to your website or launching a campaign. We create clear, useful and conversion-focused web content.',FileText]
];

export default function Services(){return <Layout>
  <div className="inner-page services-page">
    <Hero className="inner-hero" title="Services" description="All our digital marketing services start with a free 30-minute consultation call where we find the best strategy towards reaching your goals." image={hero}/>

    <section className="services-showcase">
      <div className="container service-stagger-grid">
        {services.map(([t,d,Icon],i)=><article className={`service-card service-card-${i+1}`} key={t}>
          <Icon size={45} strokeWidth={1.6}/><h3>{t}</h3><p>{d}</p><button className="btn service-btn">Book a free 30 minute meeting</button>
        </article>)}
      </div>
    </section>

    <section className="strategy-band services-strategy"><div className="container text-center"><h2>What Happens When I Hire Lunar Strategy?</h2><p>When you hire Lunar Strategy, you get an external digital marketing team that drives your entire digital marketing towards measurable results. The marketing strategy that we set up is based on your company’s business needs and goals, and we keep an ongoing pulse check to stay updated.</p><p>The specialists who are part of the team are adjusted when needed, based on what the focus is. We have specialists within most aspects of digital marketing and ensure that you always have access to the expertise you need in order to succeed.</p><p>The starting point for all work is your business goals, which are translated into key figures that we measure and report on regularly.</p></div></section>

    <section className="contact-zone"><ContactCard/></section>
    <WhyChoose image={why}/>
  </div>
</Layout>}
