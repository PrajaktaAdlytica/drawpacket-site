import "./team.css";

const people = [
  {
    "name": "Maureen Talcott",
    "role": "Construction Draw Operations",
    "bio": "Maureen maps what lenders, owners and project teams need at each stage of a monthly draw review.",
    "image": "/team-portraits/maureen-talcott.jpg"
  },
  {
    "name": "Desmond Hargrove",
    "role": "Product Design",
    "bio": "Desmond designs how reviewers move between line items, waiver records and open questions while keeping the whole draw in view.",
    "image": "/team-portraits/desmond-hargrove.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-drawpacket" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Boston, United States</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the DrawPacket team</Heading>
          <p>We focus on what construction project teams need to review a monthly draw and hand off the exceptions.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
