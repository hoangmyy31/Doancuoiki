import Layout from '../components/Layout';
import Hero from '../components/Hero';
import ContactCard from '../components/ContactCard';
import WhyChoose from '../components/WhyChoose';
import hero from '../assets/about-hero.png';
import idea from '../assets/about-idea.png';
import why from '../assets/why-choose.png';

const copy = <><p>We understand that not every company has an in-house department that is always updated and tracks the algorithms, trends, and changes within digital marketing, but we strongly believe every company should have somebody to do so!</p><p>Therefore, we started Lunar Strategy digital marketing agency – to offer companies solutions that are completely customized to fit their business needs and goals.</p><p>We tailor high-performing marketing strategies intended to serve and benefit your company long term.</p><p>Lunar Strategy is a professional digital marketing agency with a highly motivated team.</p></>;

export default function About(){return <Layout>
  <div className="inner-page about-page">
    <Hero className="inner-hero about-hero" title={<>Consistency - Drive -<br/>Curiosity - Passion</>} description="In a constantly evolving and competitive digital world, it is imperative to stay on top and in the know, be highly visible among search results and feeds, and be responsive to your audience." image={hero} button={null}/>

    <section className="difference"><div className="container"><h2 className="text-center">Make a Difference For Your Business!</h2>
      <div className="about-story-row"><div className="about-copy">{copy}</div><div className="about-idea"><img src={idea} alt="Idea illustration"/></div></div>
      <div className="about-story-row reverse"><div className="about-idea"><img src={idea} alt="Idea illustration"/></div><div className="about-copy">{copy}</div></div>
    </div></section>

    <section className="contact-zone"><ContactCard/></section>
    <WhyChoose image={why}/>
  </div>
</Layout>}
