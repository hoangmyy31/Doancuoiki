import Layout from '../components/Layout';
import Hero from '../components/Hero';
import WhyChoose from '../components/WhyChoose';
import homeHero from '../assets/home-hero.png';
import goal from '../assets/home-goal.png';
import competitors from '../assets/home-competitors.png';
import strategy from '../assets/home-strategy.png';
import launch from '../assets/home-launch.png';
import { BarChart3, Sparkles, Users } from 'lucide-react';

const work = [
  {title:'Goal', text:'To help your company grow, we want to understand your goals. With that, we can provide you with a clear roadmap towards achieving them.', img:goal},
  {title:'Competitors', text:'Every business has a heart. To create success, we build your digital marketing around your brand and your audience.', img:competitors},
  {title:'Strategy', text:'Understanding the space, audience and competitors is essential. We choose the right strategy, platform and tone for your company.', img:strategy},
  {title:'Launch', text:'Launching everything into action is the start of your new marketing strategy. Together we learn, measure and continuously improve.', img:launch},
]

export default function Home(){return <Layout>
  <Hero title={<>We Help Artists &<br/>Brands Grow.</>} description="We help artists, creators and brands scale through performance marketing, creative production and strategic media consulting." image={homeHero} button="CONTACT NOW"/>

  <section className="section intro-section"><div className="container"><div className="intro-head"><h2>WE ARE A MEDIA<br/>& PERFORMANCE AGENCY<br/>FOR THE NEW ERA.</h2><p>We combine data, creativity and culture to build impactful campaigns for artists and brands across digital platforms.</p></div><div className="feature-grid"><div><BarChart3/><h4>Data-Driven</h4><p>Performance-led decisions backed by measurable data.</p></div><div><Sparkles/><h4>Creative-Led</h4><p>Ideas that connect people and culture.</p></div><div><Users/><h4>Culture-Focused</h4><p>We speak the language of audiences and communities.</p></div></div></div></section>

  <section id="projects" className="work-section"><div className="section-label">WHAT WE DO</div><div className="container work-list">{work.map((x,i)=><article className={`work-card ${i%2?'reverse':''}`} key={x.title}><div className="work-art"><img src={x.img} alt=""/></div><div><h3>{x.title}</h3><p>{x.text}</p></div></article>)}</div></section>

  <section id="contact" className="consult-band"><div className="container consult-grid"><h2>Book A Free<br/>Digital Marketing<br/>Consultation</h2><form onSubmit={e=>e.preventDefault()}><input type="email" placeholder="Your Email" required/><button className="btn btn-wide">Book my free meeting</button></form></div></section>

  <section id="blog" className="section news"><div className="container"><div className="section-top"><h2>INSIGHTS & NEWS</h2><a href="#">VIEW ALL NEWS →</a></div><div className="news-grid">{['TikTok Ads Update 2024: What Marketers Need to Know','How We Drive 10M View For an Artist in 7 Days','Pixels Becomes TikTok Marketing Partner'].map((x,i)=><article className="news-card" key={x}><div className="fake-thumb"><b>TikTok Insights</b><span>DRAGON</span></div><h3>{x}</h3><p>August 2024</p></article>)}</div></div></section>

  <section className="section articles"><div className="container article-grid"><div><h2>Digital Marketing<br/>Articles</h2></div><article><h3>Top 5 SaaS Businesses – August 2021</h3><p>A practical look at the companies and tactics shaping growth.</p><button className="btn btn-small">Read More ›</button></article><article><h3>12 Best SaaS WordPress Themes To Convert</h3><p>Design ideas and examples that improve product communication.</p><button className="btn btn-small">Read More ›</button></article></div></section>

  <WhyChoose/>
</Layout>}
