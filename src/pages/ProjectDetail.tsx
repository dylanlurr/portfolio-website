import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '@/data/projects';
import { projectArticles } from '@/data/projectArticles';

const linkLabels = {
  live: 'live website',
  repo: 'source code',
  case_study: 'case study',
  pitch_deck: 'presentation',
  demo_video: 'demo',
  prototype: 'prototype',
  buidl: 'DoraHacks entry',
};

const categoryLabels = {
  frontend: 'Design & frontend',
  fullstack: 'Full-stack development',
  ai: 'AI & machine learning',
  quant: 'Quantitative finance',
};

export const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const projectIndex = projects.findIndex(item => item.id === projectId);
  const project = projects[projectIndex];

  useEffect(() => {
    document.title = project ? `${project.title} — Dylan Lorrenzo` : 'Project not found — Dylan Lorrenzo';
  }, [project]);

  useEffect(() => {
    if (projectIndex < 0) return;
    // Warm adjacent images so next/previous navigation can reuse decoded bitmaps.
    for (const offset of [-1, 1]) {
      const image = new Image();
      image.src = projects[(projectIndex + offset + projects.length) % projects.length].image;
      void image.decode().catch(() => {});
    }
  }, [projectIndex]);

  if (!project) {
    return (
      <div className="personal-site">
        <main className="page-column missing-project">
          <h1>Project not found</h1>
          <p>This project isn’t available. You can explore the rest of my work below.</p>
          <Link to="/#projects">Back to projects</Link>
        </main>
      </div>
    );
  }

  const article = projectArticles[project.id];
  const sections = article?.sections ?? [
    { title: 'Overview', paragraphs: [project.caseStudy?.briefDescription] },
    { title: 'The problem', paragraphs: [project.caseStudy?.problemDefinition] },
    { title: 'The solution', paragraphs: [project.caseStudy?.solutions] },
    { title: 'The experience', paragraphs: [project.caseStudy?.persona, project.caseStudy?.featuresScope] },
    { title: 'Development process', paragraphs: [project.caseStudy?.developmentProcess] },
  ];
  const resources = Object.entries(project.links).filter(
    ([key, href]) => href && !(key === 'case_study' && href.startsWith('/')),
  );
  const previous = projects[(projectIndex - 1 + projects.length) % projects.length];
  const next = projects[(projectIndex + 1) % projects.length];

  return (
    <div className="personal-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="page-column">
        <header className="identity article-identity">
          <Link className="identity-link" to="/">Dylan Lorrenzo</Link>
          <p>Developer · AI & automation</p>
        </header>
        <main id="main">
          <article className="project-article" aria-labelledby="project-title">
            <header className="article-heading">
              <h1 id="project-title">{project.title}</h1>
              <p className="article-byline">{project.date}{project.role && ` · ${project.role}`}</p>
            </header>
            <p>{article?.introduction ?? project.description}</p>
            <figure className="article-figure">
              <img
                key={project.id}
                className={project.id === 'cura-web3-health' ? 'cura-mockup' : undefined}
                src={project.image}
                alt={`${project.title} product preview`}
              />
              <figcaption>A look at {project.title}.</figcaption>
            </figure>
            {sections.map(section => section.paragraphs.some(Boolean) && (
              <section className="article-section" key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  paragraph && <p key={index}>{paragraph}</p>
                ))}
              </section>
            ))}
            <section className="article-section article-notes" aria-labelledby="project-notes-heading">
              <h2 id="project-notes-heading">Project notes</h2>
              <p>Built with {project.tags.join(', ')}.</p>
              {!!project.industry?.length && <p>Field: {project.industry.join(', ')}. Category: {categoryLabels[project.category]}.</p>}
              {!!project.metrics?.length && (
                <dl>
                  {project.metrics.map(metric => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
            {!!resources.length && <section className="article-section article-resources" aria-labelledby="resources-heading">
              <h2 id="resources-heading">Explore the project</h2>
              <p>You can explore the {resources.map(([key, href], index) => (
                <span key={key}>
                  {index > 0 && (index === resources.length - 1 ? (resources.length > 2 ? ', and ' : ' and ') : ', ')}
                  <a href={href} target="_blank" rel="noopener noreferrer">{linkLabels[key as keyof typeof linkLabels]}</a>

                </span>
              ))} for more detail.</p>
            </section>}
          </article>
          <nav className="article-pagination" aria-label="More projects">
            <Link to={`/project/${previous.id}`} data-project-sweep="previous">
              <span>Previous</span>
              {previous.title}
            </Link>
            <Link to={`/project/${next.id}`} data-project-sweep="next">
              <span>Next</span>
              {next.title}
            </Link>
          </nav>
        </main>
      </div>
    </div>
  );
};
