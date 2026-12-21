import Entry from '@/components/Entry';
import ThemeToggle from '@/components/ThemeToggle';
import { siteContent as c } from '@/data/content';
import { getLatestPosts } from '@/lib/feed';
import { monthYear, yearRange } from '@/lib/utils';

// Fully static: the blog feed is read once per build.
export const dynamic = 'force-static';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default async function Home() {
  const posts = await getLatestPosts(c.blog.feedUrl, c.articles);
  const [ledeBefore, ledeAfter] = c.profile.lede.split('{blog}');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: c.profile.name,
    url: 'https://www.samlafell.com',
    jobTitle: c.experience[0].role,
    worksFor: { '@type': 'Organization', name: c.experience[0].company },
    address: { '@type': 'PostalAddress', addressLocality: 'Raleigh', addressRegion: 'NC' },
    sameAs: c.contact.links.map((l) => l.url),
  };

  return (
    <div className="wrap">
      <a className="skip" href="#top">Skip to content</a>

      <header>
        <a className="wordmark" href="#top">{c.profile.name}</a>
        <nav aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#writing">Writing</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </header>

      <main id="top">
        <div className="hero">
          <h1>{c.profile.name}</h1>
          <p className="role">{c.profile.role}</p>
          <p className="lede">
            {ledeBefore}
            <a href={c.blog.url} {...external}>{c.blog.name}</a>
            {ledeAfter}
          </p>
          <p>
            <a className="button" href={c.blog.url} {...external}>Read my writing →</a>
            <a className="quiet-link" href={c.profile.resumeUrl}>Résumé (PDF)</a>
          </p>
        </div>

        <section id="strengths" aria-labelledby="strengths-h">
          <h2 id="strengths-h">What I&apos;m good at</h2>
          {c.strengths.map((s) => (
            <div className="strength" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
          <p className="tools">{c.tools.join(' · ')}</p>
        </section>

        <section id="experience" aria-labelledby="experience-h">
          <h2 id="experience-h">Experience</h2>
          {c.experience.map((job) => (
            <Entry
              key={`${job.company}-${job.startDate}`}
              title={job.company}
              subtitle={job.role}
              aside={yearRange(job.startDate, job.endDate)}
            >
              {job.summary}
            </Entry>
          ))}
        </section>

        <section id="certifications" aria-labelledby="certifications-h">
          <h2 id="certifications-h">Certifications</h2>
          {c.certifications.map((cert) => (
            <Entry
              key={cert.name}
              title={<a href={cert.credentialUrl} {...external}>{cert.name}</a>}
              subtitle={cert.issuer}
              aside={monthYear(cert.dateObtained)}
            />
          ))}
        </section>

        <section id="writing" aria-labelledby="writing-h">
          <h2 id="writing-h">Writing</h2>
          <p className="section-intro">
            Essays on data engineering, AI tooling, and the craft of working with data at{' '}
            <a href={c.blog.url} {...external}>{c.blog.name}</a>. Recent posts:
          </p>
          <ul className="posts">
            {posts.map((p) => (
              <li key={p.url}>
                <a href={p.url} {...external}>{p.title}</a>
                <span className="post-date">{monthYear(p.publishedDate)}</span>
              </li>
            ))}
          </ul>
          <a className="ghost" href={c.blog.subscribeUrl} {...external}>Subscribe to the newsletter →</a>
        </section>

        <section id="projects" aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>
          {c.projects.map((p) => (
            <Entry
              key={p.title}
              title={p.title}
              subtitle={p.kind}
              aside={
                <>
                  {p.dates}
                  {p.link && (
                    <>
                      {' · '}
                      <a href={p.link.url} {...external}>{p.link.label}</a>
                    </>
                  )}
                </>
              }
            >
              {p.description}
            </Entry>
          ))}
        </section>

        <section id="education" aria-labelledby="education-h">
          <h2 id="education-h">Education</h2>
          {c.education.map((e) => (
            <Entry key={e.degree} title={e.degree} aside={e.year}>
              {e.school}
            </Entry>
          ))}
          <p className="tools">Languages: {c.languages.join(' · ')}</p>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Contact</h2>
          <p>{c.contact.blurb}</p>
          <p className="contact-links">
            <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
            {c.contact.links.map((l) => (
              <span key={l.url}>
                {' · '}
                <a href={l.url} {...external}>{l.label}</a>
              </span>
            ))}
          </p>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} {c.profile.name} · {c.profile.location}
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
