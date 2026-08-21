export default function Hero({title,description,image,button='Contact Us',className=''}){
  return <section className={`hero ${className}`.trim()}><div className="container hero-grid"><div><h1>{title}</h1><p>{description}</p>{button && <a href="#contact" className="btn btn-small">{button}</a>}</div><div className="hero-art"><img src={image} alt="Agency illustration"/></div></div></section>
}
