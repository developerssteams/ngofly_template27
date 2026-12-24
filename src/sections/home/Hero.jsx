import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__in">
        <div className="hero__copy">
          <span className="eyebrow">Verified causes · Transparent impact</span>
          <h1>Every person deserves food, shelter <span>and</span> <em>dignity.</em></h1>
          <p className="hero__lead">We reach people in need with food, education and a way back to a stable life. Your donation goes straight to the cause you choose.</p>
          <div className="row"><Link to="/campaigns" className="btn btn--accent">Donate now</Link><a href="#how" className="btn btn--line-light">How it works</a></div>
        </div>
        <div className="hero__pile">
          <figure className="hero__print hero__print--back"><img src="/assets/images/grain-hands.jpg" alt="Hands holding grain together" /></figure>
          <figure className="hero__print hero__print--mid"><img src="/assets/images/girls-reading.jpg" alt="Three girls reading a book together" /></figure>
          <figure className="hero__print hero__print--top" data-slider="" data-interval="4400">
            <div data-slider-track="">
              <img src="/assets/images/outdoor-class.jpg" alt="Teacher with children sitting at an outdoor class" className="is-active" style={{ objectPosition: '30% center' }} />
              <img src="/assets/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" style={{ objectPosition: '30% center' }} />
              <img src="/assets/images/women-group.jpg" alt="Women of a community group sitting together in a circle" style={{ objectPosition: '70% center' }} />
            </div>
            <figcaption>From the field <span className="slider__dots" aria-hidden="true"><i className="is-active" /><i /><i /></span></figcaption>
          </figure>
          <a href="#monthly" className="hero__tag"><b>Give monthly</b>from ₹500 →</a>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          <span>80G tax receipt</span>
          <span>Secure payments</span>
          <span>Verified causes</span>
          <span>Regular updates</span>
          <span>Transparent impact</span>
          <span>80G tax receipt</span>
          <span>Secure payments</span>
          <span>Verified causes</span>
          <span>Regular updates</span>
          <span>Transparent impact</span>
          <span>80G tax receipt</span>
          <span>Secure payments</span>
          <span>Verified causes</span>
          <span>Regular updates</span>
          <span>Transparent impact</span>
          <span>80G tax receipt</span>
          <span>Secure payments</span>
          <span>Verified causes</span>
          <span>Regular updates</span>
          <span>Transparent impact</span>
        </div>
      </div>
    </section>
  );
}
