import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { Locale } from "../types";
import { homeAnchorPath } from "../utils/paths";

interface ProjectDetailPageProps {
  locale: Locale;
}

export function ProjectDetailPage({ locale }: ProjectDetailPageProps) {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug && item.detailAvailable);
  const isInteractionSupplement = project?.slug === "interactive-logic-practice";

  const videoEntries = project
    ? project.videoUrls?.length
      ? project.videoUrls
      : project.videoUrl
        ? [
            {
              label: {
                zh: "项目演示视频",
                en: "Project demo video"
              },
              url: project.videoUrl
            }
          ]
        : []
    : [];

  if (!project) {
    return (
      <section className="section narrow">
        <p className="eyebrow">404</p>
        <h1>{locale === "zh" ? "项目不存在" : "Project not found"}</h1>
        <p>
          {locale === "zh"
            ? "这个项目详情页还没有建立，或者当前链接无效。"
            : "This project page has not been created yet, or the current link is invalid."}
        </p>
        <a className="button primary" href={homeAnchorPath()}>
          {locale === "zh" ? "返回首页" : "Back to home"}
        </a>
      </section>
    );
  }

  return (
    <section className="section detail-page">
      <div className="detail-header">
        <div>
          <p className="eyebrow">{project.category[locale]}</p>
          <h1>{project.title[locale]}</h1>
          <p className="detail-summary">{project.summary[locale]}</p>
        </div>
        <div className="detail-meta-card">
          <span>{project.year}</span>
          <p>{project.role[locale]}</p>
          <div className="project-tags">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>

      {isInteractionSupplement ? null : (
        <div className="detail-cover">
          <img src={project.coverImage} alt={project.title[locale]} />
        </div>
      )}

      <div className="detail-grid">
        {isInteractionSupplement ? null : (
          <article className="detail-block">
            <h2>{locale === "zh" ? "项目职责" : "Role"}</h2>
            <p>{project.role[locale]}</p>
          </article>
        )}
        <article className="detail-block">
          <h2>{locale === "zh" ? "项目亮点" : "Highlights"}</h2>
          <ul className="detail-list">
            {project.highlights.map((highlight) => (
              <li key={highlight.en}>{highlight[locale]}</li>
            ))}
          </ul>
        </article>
      </div>

      <article className="detail-block">
        <div className="detail-block-heading">
          <h2>{locale === "zh" ? "项目画面" : "Project visuals"}</h2>
          {videoEntries.length > 0 ? (
            <a href={videoEntries[0].url} target="_blank" rel="noreferrer">
              {locale === "zh" ? "查看视频" : "Watch video"}
            </a>
          ) : (
            <span className="muted">
              {locale === "zh" ? "可后续补充视频链接" : "Video link can be added later"}
            </span>
          )}
        </div>

        {videoEntries.length > 0 ? (
          <div className="detail-video-stack">
            {videoEntries.map((video) => (
              <div key={video.url} className="detail-video">
                <div className="detail-video-heading">
                  <strong>{video.label[locale]}</strong>
                  <a href={video.url} target="_blank" rel="noreferrer">
                    {locale === "zh" ? "打开视频" : "Open video"}
                  </a>
                </div>
                <video controls preload="metadata" playsInline>
                  <source src={video.url} type="video/mp4" />
                  {locale === "zh"
                    ? "当前浏览器不支持视频播放，请使用上方链接打开。"
                    : "Your browser does not support inline video playback. Please use the link above."}
                </video>
              </div>
            ))}
          </div>
        ) : null}

        <div className="gallery-grid">
          {project.gallery.map((image, index) => (
            <img
              key={`${project.slug}-${image}`}
              className={
                project.slug === "interactive-logic-practice"
                  ? "gallery-image gallery-image-full"
                  : project.slug === "stylized-3d-assets" && index === 1
                    ? "gallery-image gallery-image-tall"
                    : "gallery-image"
              }
              src={image}
              alt={`${project.title[locale]} ${index + 1}`}
              loading="lazy"
            />
          ))}
        </div>
      </article>

      <div className="detail-actions">
        <a className="button secondary" href={homeAnchorPath()}>
          {locale === "zh" ? "返回首页" : "Back to home"}
        </a>
      </div>
    </section>
  );
}
