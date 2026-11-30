"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { FULL_NAME } from "@/lib/site";
import { CurrentYear } from "./CurrentYear";
import styles from "./Footer.module.css";

/**
 * Closes the page with a plain-text summary of what the desk's windows hold
 * (projects, experience, stack). The windows only render when opened, so this is
 * also what search engines read: same content, always in the HTML.
 */
export function Footer() {
  const { t, profile } = useI18n();

  return (
    <footer className={styles.footer}>
      <div className={styles.summary}>
        <section className={styles.intro} aria-labelledby="footer-name">
          <h2 id="footer-name">{FULL_NAME}</h2>
          <p className={styles.role}>
            {profile.role} · {profile.location}
          </p>
          <p>{profile.bio[0]}</p>
        </section>

        <section aria-labelledby="footer-projects">
          <h2 id="footer-projects">{t.folders.projects}</h2>
          <ul>
            {profile.projects.map((project) => (
              <li key={project.title}>
                <strong>{project.title}</strong>
                {": "}
                {project.tagline ?? project.description}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="footer-experience">
          <h2 id="footer-experience">{t.folders.experience}</h2>
          <ul>
            {profile.experience.map((job) => (
              <li key={job.id}>
                <strong>{job.role}</strong>
                {" · "}
                {job.company}
                <span className={styles.period}>{job.period}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="footer-stack">
          <h2 id="footer-stack">{t.folders.stack}</h2>
          <ul>
            {profile.stack.map((group) => (
              <li key={group.name}>
                <strong>{group.name}</strong>
                {": "}
                {group.items.join(", ")}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className={styles.legal}>
        © <CurrentYear /> {FULL_NAME}. {t.footer}
      </p>
    </footer>
  );
}
