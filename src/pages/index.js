import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Get Started
          </Link>
          <Link
            className="button button--outline button--lg"
            style={{ marginLeft: '1rem', color: 'white', borderColor: 'white' }}
            to="/docs/api/overview">
            API Reference
          </Link>
        </div>
      </div>
    </header>
  );
}

const FeatureList = [
  {
    title: 'AI-Powered Chat',
    icon: '💬',
    description: (
      <>
        Interact with your location data using natural language. Upload files,
        ask questions, and get intelligent insights powered by GPT-4o.
      </>
    ),
  },
  {
    title: 'Tapestry Reports',
    icon: '📊',
    description: (
      <>
        Generate beautiful PDF reports with Esri Tapestry demographic segmentation.
        Understand your customers with 67 detailed consumer segments.
      </>
    ),
  },
  {
    title: 'Marketing Studio',
    icon: '🎨',
    description: (
      <>
        Create targeted marketing content with AI-generated copy and images.
        Powered by Gemini Imagen 3 for stunning visuals.
      </>
    ),
  },
  {
    title: 'Multi-Agent Architecture',
    icon: '🤖',
    description: (
      <>
        Built on a Manus-inspired multi-agent system with Orchestrator, Planner,
        Executor, and Verifier agents working together.
      </>
    ),
  },
  {
    title: 'Real-time Transparency',
    icon: '👁️',
    description: (
      <>
        Watch the AI think in real-time. See tool calls, progress updates, and
        reasoning as tasks execute through SSE streaming.
      </>
    ),
  },
  {
    title: 'ArcGIS Integration',
    icon: '🗺️',
    description: (
      <>
        Deep integration with Esri ArcGIS for geocoding, demographics,
        trade areas, and interactive map visualization.
      </>
    ),
  },
];

function Feature({ icon, title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md" style={{ marginBottom: '2rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickLinks() {
  return (
    <section className={styles.quickLinks}>
      <div className="container">
        <Heading as="h2" className="text--center" style={{ marginBottom: '2rem' }}>
          Quick Links
        </Heading>
        <div className="row">
          <div className="col col--3">
            <div className={styles.quickLinkCard}>
              <h3>🚀 Quick Start</h3>
              <p>Get up and running in 5 minutes</p>
              <Link to="/docs/guides/quick-start">Start Building →</Link>
            </div>
          </div>
          <div className="col col--3">
            <div className={styles.quickLinkCard}>
              <h3>📖 API Reference</h3>
              <p>Complete API documentation</p>
              <Link to="/docs/api/overview">View API →</Link>
            </div>
          </div>
          <div className="col col--3">
            <div className={styles.quickLinkCard}>
              <h3>🔧 Agent System</h3>
              <p>Learn about multi-agent architecture</p>
              <Link to="/docs/concepts/agent-system">Learn More →</Link>
            </div>
          </div>
          <div className="col col--3">
            <div className={styles.quickLinkCard}>
              <h3>🗺️ Tapestry</h3>
              <p>Understand consumer segmentation</p>
              <Link to="/docs/concepts/tapestry-segmentation">Explore →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Documentation for MarketInsightsAI - Autonomous AI Agent Platform for Location Intelligence">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <QuickLinks />
      </main>
    </Layout>
  );
}
