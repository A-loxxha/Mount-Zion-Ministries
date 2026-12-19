import BishRev from  "../assets/Bish&Rev.png"
import churchZion from "../assets/churchZion.jpg"
import bish from "../assets/bish.png"
import Rev from "../assets/Rev.jpg"

const RevR = Rev
const Bish = bish
const BishAndRev = BishRev
const ChurchOfZion = churchZion

const church = {
  name: 'Mt Zion Ministries',
  tagline: 'A place to belong, believe and become',
  intro:
    'Yoooow Hapa ivi',
  story: [
    'Story ya Kanisa,kumbuka',
    'Something about the church',
  ],
  quote: 'Walking in the Light',
  photo: ChurchOfZion,
  facts: [
    { label: 'Founded', value: '20XX'},
    { label: 'Sunday service', value: '9:00 AM'},
    { label: 'Mon-Fri Lunch Hour Services', value: '1:00 PM'},
  ],
};

const founders = {
  names: 'Bishop George & Rev Jane',
  signature: 'George & Jane',
  photo: BishAndRev,
  people: [
    {
      name: 'Bishop George',
      role: 'Founder & Bishop',
      bio: 'Bishop George has served in pastoral and apostolic ministry for over 40 years, offering sound biblical teaching, spiritual oversight, and compassionate leadership. His vision is to raise mature disciples, build thriving local churches, and bring lasting spiritual and social transformation to communities. Outside of pulpit ministry, he is dedicated to mentoring emerging pastors, leading missions initiatives, and spending quality time with his family',
      photo: Bish,
    },
    {
      name: 'Reverend Jane',
      role: 'Reverend',
      bio: 'Reverend Jane has served in ministry for over 15 years, bringing warmth, biblical depth, and practical wisdom to every message. Her heart is to see families strengthened, young leaders equipped, and communities transformed through the love and grace of Jesus Christ. Outside of pulpit ministry, she enjoys mentoring women in leadership, community outreach initiatives, and spending quality time with her family',
      photo: RevR,
    },
  ],
};

const location = {
  address: 'Mount Zion Road, Thika, Kenya',
  lines: ['Mount Zion Road, Thika, Kenya'],
  times: [
    { day: 'Sunday', time: '9:00 AM' }
  ],
};
// --------------------------------

export default function About() {
  const q = encodeURIComponent(location.address);

  return (
    <main className="about">
      <section className="about-hero">
        <div className="about-hero__photo">
          <img src={founders.photo} alt="Our founders" />
        </div>

        <div className="about-hero__panel">
          <p className="about-hero__tagline">{church.tagline}</p>
          <p className="about-hero__intro">{church.intro}</p>
          <a href="#story" className="about-hero__link">Learn more &rarr;</a>
        </div>

        <h1 className="about-hero__title">About Us</h1>
      </section>
      <section id="story" className="about-story py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <p className="about-eyebrow">Our story</p>
              <h2 className="about-heading">About {church.name}</h2>
              {church.story.map((p, i) => (
                <p key={i} className="about-text">{p}</p>
              ))}

              <div className="about-facts">
                {church.facts.map((f) => (
                  <div key={f.label}>
                    <div className="about-facts__value">{f.value}</div>
                    <div className="about-facts__label">{f.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-5 offset-lg-1">
              <div className="about-frame">
                <img src={church.photo} alt={church.name} />
                <div className="about-frame__signature">Mount Zion</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-quote">
        <div className="container">
          <span className="about-quote__mark">&ldquo;</span>
          <p className="about-quote__text">{church.quote}</p>
        </div>
      </section>

      <section className="about-founders py-5">
        <div className="container py-lg-5">
          <p className="about-eyebrow text-center">Our founders</p>
          <h2 className="about-heading text-center mb-5">{founders.names}</h2>

          <div className="row g-4 justify-content-center">
            {founders.people.map((p) => (
              <div key={p.name} className="col-md-6 col-lg-5">
                <article className="founder-card">
                  <img src={p.photo} alt={p.name} />
                  <div className="founder-card__body">
                    <h3>{p.name}</h3>
                    <p className="founder-card__role">{p.role}</p>
                    <p className="mb-0">{p.bio}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-location">
        <div className="container">
          <div className="row align-items-stretch g-0">
            <div className="col-lg-5 about-location__info">
              <p className="about-eyebrow about-eyebrow--dark">Find us</p>
              <h2 className="about-heading about-heading--dark">Visit us this Sunday</h2>

              <address className="about-location__address">
                {location.lines.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </address>

              <ul className="about-location__times list-unstyled">
                {location.times.map((t) => (
                  <li key={t.day}>
                    <strong>{t.day}</strong> <span>{t.time}</span>
                  </li>
                ))}
              </ul>

              <a
                className="btn btn-dark px-4"
                href={`https://www.google.com/maps/place/Mount+zion+church+cathedral/@-1.0520113,37.0684916,17z/data=!3m1!4b1!4m6!3m5!1s0x182f4f0153132973:0xb22223ad7a4f44b2!8m2!3d-1.0520167!4d37.0710665!16s%2Fg%2F11hdxgqn7t?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D`}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
            </div>

            <div className="col-lg-7">
              <iframe
                className="about-location__map"
                title="Church location map"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.145798340886!2d37.068491575368704!3d-1.052011335415761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f4f0153132973%3A0xb22223ad7a4f44b2!2sMount%20zion%20church%20cathedral!5e0!3m2!1sen!2ske!4v1797699172961!5m2!1sen!2ske`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}