import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";

const guides = [
  {
    title: "Enterprise Architecture",
    description: "Org strategy, governance, security, integrations, and scale.",
    to: "/docs/architecture",
  },
  {
    title: "Salesforce Security",
    description: "Identity, object and field permissions, sharing, and secure Apex.",
    to: "/docs/security",
  },
  {
    title: "Service Cloud",
    description: "Voice, entitlements, milestones, service contracts, and Knowledge.",
    to: "/docs/service-cloud",
  },
  {
    title: "Apex",
    description: "Governor limits, bulkification, triggers, and async Apex.",
    to: "/docs/apex",
  },
  {
    title: "Lightning Web Components",
    description: "Lifecycle hooks, wire service, Lightning Message Service, and performance.",
    to: "/docs/lwc",
  },
  {
    title: "Agentforce",
    description: "Agents, topics, actions, the Trust Layer, and governance.",
    to: "/docs/agentforce",
  },
];

export default function Home() {
  return (
    <Layout title="Home" description="Salesforce interview preparation guide">
      <header className="hero hero--primary">
        <div className="container">
          <h1 className="hero__title">Salesforce Interview Master Guide</h1>
          <p className="hero__subtitle">
            A practical guide to Salesforce interview preparation.
          </p>
          <Link className="button button--secondary button--lg" to="/docs/intro">
            Start studying
          </Link>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <div className="row">
          {guides.map((guide) => (
            <div className="col col--4 margin-bottom--lg" key={guide.to}>
              <div className="card">
                <div className="card__header">
                  <h2>{guide.title}</h2>
                </div>
                <div className="card__body">
                  <p>{guide.description}</p>
                </div>
                <div className="card__footer">
                  <Link className="button button--primary button--block" to={guide.to}>
                    Read guide
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
