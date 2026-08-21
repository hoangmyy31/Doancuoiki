import whyImg from '../assets/why-choose.png';
export default function WhyChoose({image=whyImg}){
  return <section className="section why-section"><div className="container two-col align-center">
    <div><h2 className="caps">WHY YOU CHOOSE<br/>DRAGON AGENCY ?</h2><p>To get customers, it is imperative to be seen by the mass. Every successful company is unique and needs contrasting digital marketing strategies. Book a meeting with us and we will help you find the correct strategy for your company.</p><a className="btn" href="#contact">Book Free Meeting <span>›</span></a></div>
    <div className="art-shell"><img src={image} alt="Digital marketing illustration"/></div>
  </div></section>
}
