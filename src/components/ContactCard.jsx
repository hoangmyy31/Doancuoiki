export default function ContactCard(){
  return <section id="contact" className="contact-card container">
    <div>
      <h2>Let us discuss your<br/>marketing strategy!</h2>
      <p>Organ: 558264-4721</p><p>Lunar Holding LDA</p><p>info@lunarstrategy.com</p><p>+467-7274-72850</p>
      <button className="btn btn-outline">Book a free consultation</button>
    </div>
    <form onSubmit={(e)=>e.preventDefault()}>
      <h4>Or you can also contact us here</h4>
      <input placeholder="Name" required/><input type="email" placeholder="Email" required/><input placeholder="Subject"/><textarea placeholder="Message" rows="4"/>
      <button className="btn btn-wide">Send</button>
    </form>
  </section>
}
