import { featuredProjects, supportProject } from "../data/projects";
import { experienceItems, honorItems, siteProfile } from "../content/siteContent";
import { Locale } from "../types";
import { ProjectCard } from "../components/ProjectCard";
import { homeAnchorPath } from "../utils/paths";

interface HomePageProps {
  locale: Locale;
}

export function HomePage({ locale }: HomePageProps) {
  return (
    <>
      <section className="hero section" id="hero">
        <div className="hero-copy">
          <div className="status-badge">
            <span className="status-dot" />
            <span>{locale === "zh" ? "正在找实习" : "Actively seeking internships"}</span>
          </div>
          <h1>{siteProfile.title[locale]}</h1>
          <p className="hero-subtitle">{siteProfile.subtitle[locale]}</p>
          <div className="hero-quickfacts">
            {siteProfile.heroFacts.slice(0, 4).map((fact) => (
              <div key={fact.label.en} className="hero-quickfact">
                <span>{fact.label[locale]}</span>
                <strong>{fact.value[locale]}</strong>
              </div>
            ))}
          </div>
          <p className="hero-intro">{siteProfile.intro[locale]}</p>
          <div className="hero-tags">
            {siteProfile.heroTags.map((tag) => (
              <span key={tag.en}>{tag[locale]}</span>
            ))}
          </div>
          <div className="hero-actions">
            <a className="button primary" href={homeAnchorPath("projects")}>
              {locale === "zh" ? "查看匹配岗位的项目" : "See role-matched projects"}
            </a>
            <a
              className="button secondary"
              href={siteProfile.resumePath}
              target="_blank"
              rel="noreferrer"
            >
              {locale === "zh" ? "打开简历 PDF" : "Open resume PDF"}
            </a>
          </div>
        </div>
        <aside className="hero-panel">
          <p className="eyebrow">{locale === "zh" ? "候选人资料" : "Candidate profile"}</p>
          <h2>{siteProfile.name}</h2>
          <p>{siteProfile.location[locale]}</p>
          <div className="hero-facts">
            {siteProfile.heroFacts.slice(4).map((fact) => (
              <div key={fact.label.en} className="hero-fact">
                <span>{fact.label[locale]}</span>
                <strong>{fact.value[locale]}</strong>
              </div>
            ))}
          </div>
          <div className="contact-stack">
            {siteProfile.contacts.map((contact) => (
              <div key={contact.label.en} className="contact-item">
                <span>{contact.label[locale]}</span>
                {contact.href ? (
                  <a href={contact.href}>{contact.value}</a>
                ) : (
                  <strong>{contact.value}</strong>
                )}
              </div>
            ))}
          </div>
          <a className="hero-panel-link" href={homeAnchorPath("contact")}>
            {locale === "zh" ? "立即查看联系方式" : "View contact details"}
          </a>
        </aside>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <p className="eyebrow">01</p>
          <h2>{siteProfile.sectionTitles.about[locale]}</h2>
        </div>
        <div className="about-grid">
          <div className="copy-stack">
            {siteProfile.about.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[locale]}</p>
            ))}
          </div>
          <div className="education-panel">
            {siteProfile.education.map((item) => (
              <article key={item.period} className="education-item">
                <span>{item.period}</span>
                <h3>{item.school[locale]}</h3>
                <p>{item.degree[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">02</p>
          <h2>{siteProfile.sectionTitles.skills[locale]}</h2>
        </div>
        <div className="skill-grid">
          {siteProfile.skills.map((group) => (
            <article key={group.title.en} className="skill-card">
              <h3>{group.title[locale]}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">03</p>
          <h2>{siteProfile.sectionTitles.projects[locale]}</h2>
          <p>
            {locale === "zh"
              ? "项目顺序按照数字展陈、UE5 可视化、3D 资产与交互补充来组织，直接对应我当前重点投递的实习岗位。"
              : "The project order is intentionally arranged around digital exhibition, UE5 visualization, 3D assets, and interaction support to match the roles I am targeting."}
          </p>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
          {supportProject ? <ProjectCard project={supportProject} locale={locale} /> : null}
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">04</p>
          <h2>{siteProfile.sectionTitles.experience[locale]}</h2>
        </div>
        <div className="timeline-grid">
          <div className="timeline-column">
            <h3>{locale === "zh" ? "项目与学习经历" : "Projects and learning"}</h3>
            {experienceItems.map((item) => (
              <article key={item.title.en} className="timeline-item">
                <span>{item.period}</span>
                <h4>{item.title[locale]}</h4>
                <p>{item.body[locale]}</p>
              </article>
            ))}
          </div>
          <div className="timeline-column">
            <h3>{locale === "zh" ? "荣誉与证书" : "Awards and certificates"}</h3>
            {honorItems.map((item) => (
              <article key={item.title.en} className="timeline-item">
                <span>{item.period}</span>
                <h4>{item.title[locale]}</h4>
                <p>{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">05</p>
          <h2>{siteProfile.sectionTitles.contact[locale]}</h2>
          <p>
            {locale === "zh"
              ? "欢迎联系我了解更多项目细节、作品原图和视频演示。"
              : "Feel free to contact me for project details, source images, and demo videos."}
          </p>
        </div>
        <div className="contact-panel">
          {siteProfile.contacts.map((contact) => (
            <article key={contact.label.en} className="contact-card">
              <span>{contact.label[locale]}</span>
              {contact.href ? (
                <a href={contact.href}>{contact.value}</a>
              ) : (
                <strong>{contact.value}</strong>
              )}
            </article>
          ))}
          <article className="contact-card">
            <span>{locale === "zh" ? "简历" : "Resume"}</span>
            <a href={siteProfile.resumePath} target="_blank" rel="noreferrer">
              {locale === "zh" ? "打开 PDF" : "Open PDF"}
            </a>
          </article>
        </div>
      </section>
    </>
  );
}
