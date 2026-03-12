import founder from "../assets/founder.png";

const About = () => {
  return (
    <div className="about-page">
      <img className="about-page__image" src={founder} alt="Founder" />
      <h2 className="about-page__heading">ABOUT US</h2>
      <article className="about-page__content">
        <div>
          <p>
            It all started in a tiny kitchen with one big obsession: finding a
            burger that didn't just fill you up but actually made your day.
            After traveling through 50 cities and tasting over 300 patties, our
            founder realized the best burger isn’t about fancy tricks—it’s about
            the <strong>soul of the ingredients</strong>.
          </p>

          <p>
            At <span className="about-page__brand-name">BURGERS</span>, we’ve
            traded the "fast food" freezer for a farm-to-table philosophy.
          </p>

          <p>
            Our mission is simple: to serve food that makes you feel at home,
            even when you're on the go. Whether you’re stopping by for a quick
            lunch or bringing the family for a Friday tradition, we promise a
            meal that is{" "}
            <strong>scrumptious, sustainable, and served with a smile</strong>.
          </p>
        </div>
      </article>
    </div>
  );
};

export default About;
