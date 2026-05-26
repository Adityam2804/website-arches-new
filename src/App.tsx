import React, { useState } from "react";
import "./App.css";

type StatItem = {
  label: string;
  value: string;
};

type ProjectItem = {
  tag: string;
  title: string;
  description: string;
};

const stats: StatItem[] = [
  { label: "Projects", value: "25+" },
  { label: "Publications", value: "80+" },
  { label: "Researchers", value: "30+" },
  { label: "Research Areas", value: "5+" },
];

const projects: ProjectItem[] = [
  {
    tag: "Optimization + Social Impact",
    title: "Equitable Resource Sharing",
    description:
      "Decision-support tools helping organizations coordinate resources and improve community outcomes.",
  },
  {
    tag: "Human-Centered AI",
    title: "Predictive Healthcare Analytics",
    description:
      "Mathematical models and AI systems designed to support healthcare and social good decision making.",
  },
  {
    tag: "Research Discovery",
    title: "Publication Intelligence",
    description:
      "AI-assisted search and summaries across ARCHES projects, people, publications, and events.",
  },
];

const researchChips = [
  "Healthcare",
  "Equity",
  "Optimization",
  "Humanitarian Logistics",
  "AI for Social Good",
];

function App() {
  const [query, setQuery] = useState<string>("");

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brandIcon">A</div>
          <div>
            <div className="logo">ARCHES</div>
            <div className="tagline">Analytics for Humane & Equitable Society</div>
          </div>
        </div>

        <nav className="navLinks">
          <span>Who We Are</span>
          <span>Projects</span>
          <span>Publications</span>
          <span>People</span>
          <span>Contact</span>
        </nav>
      </header>

      <section className="hero">
        <div className="blob blobOne" />
        <div className="blob blobTwo" />

        <div className="heroLeft">
          <div className="eyebrow">Research • Analytics • Social Impact</div>

          <h1 className="heroTitle">
            Analytical research for a humane and equitable society.
          </h1>

          <p className="heroText">
            ARCHES develops predictive analytics, optimization methods, and
            decision-support systems to address complex societal challenges and
            support vulnerable populations.
          </p>

          <div className="buttonRow">
            <button className="primaryButton">Explore Projects</button>
            <button className="secondaryButton">View Publications</button>
          </div>

          <div className="chipRow">
            {researchChips.map((chip) => (
              <span className="chip" key={chip}>
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="heroRight">
          <div className="aiCard">
            <div className="aiHeader">
              <div>
                <div className="aiLabel">AI Research Assistant</div>
                <h2>Ask ARCHES</h2>
              </div>
              <div className="pulseDot" />
            </div>

            <p>
              Explore projects, publications, people, and research areas using
              natural language.
            </p>

            <div className="aiSearch">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ask: Who works on healthcare analytics?"
              />
              <button>Ask</button>
            </div>

            <div className="samplePrompts">
              <span>Try:</span>
              <button>Show equity projects</button>
              <button>Summarize recent publications</button>
              <button>Find optimization researchers</button>
            </div>
          </div>

          <div className="networkCard">
            <div className="node centerNode">ARCHES</div>
            <div className="node nodeOne">Projects</div>
            <div className="node nodeTwo">People</div>
            <div className="node nodeThree">Papers</div>
            <div className="node nodeFour">Events</div>
            <div className="line lineOne" />
            <div className="line lineTwo" />
            <div className="line lineThree" />
            <div className="line lineFour" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="sectionHeader">
          <div>
            <p className="sectionKicker">Who We Are</p>
            <h2 className="sectionTitle">A collaborative research ecosystem.</h2>
          </div>

          <p className="sectionText">
            ARCHES bridges analytical technology with society’s profound needs.
            The platform can evolve from a static research website into a
            dynamic discovery experience.
          </p>
        </div>

        <div className="statsGrid">
          {stats.map((item) => (
            <div className="statCard" key={item.label}>
              <div className="statNumber">{item.value}</div>
              <div className="statLabel">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="researchSection">
        <div className="sectionHeader light">
          <div>
            <p className="sectionKicker lightText">What We Do</p>
            <h2 className="sectionTitle">Explore research with better discovery.</h2>
          </div>

          <p className="sectionText lightText">
            A modern homepage can highlight current work, connect visitors to
            publications faster, and make ARCHES feel active and alive.
          </p>
        </div>

        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <div className="projectTag">{project.tag}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button className="cardLink">Learn more →</button>
            </article>
          ))}
        </div>
      </section>

      <section className="featureSection">
        <div className="featureCard">
          <h2>Future POC Ideas</h2>
          <div className="featureGrid">
            <div>
              <h3>Semantic Search</h3>
              <p>Search research by meaning, not just exact keywords.</p>
            </div>
            <div>
              <h3>Publication Summaries</h3>
              <p>Generate readable summaries for visitors and students.</p>
            </div>
            <div>
              <h3>Research Graph</h3>
              <p>Visualize relationships between people, papers, and projects.</p>
            </div>
            <div>
              <h3>Events CMS</h3>
              <p>Replace static event pages with admin-managed content.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <h2>ARCHES</h2>
          <p>Analytical Research Collaborative for a Humane and Equitable Society</p>
        </div>
        <div className="footerLinks">
          <span>Projects</span>
          <span>Publications</span>
          <span>People</span>
          <span>Contact</span>
        </div>
      </footer>
    </div>
  );
}

export default App;