"use client";

import { useState } from "react";
import {
  mepProjectFilters,
  mepProjects,
  type MepProjectFilter,
} from "@/lib/mep";

export function MepProjects() {
  const [filter, setFilter] = useState<MepProjectFilter>("ALL PROJECTS");

  const visibleProjects =
    filter === "ALL PROJECTS"
      ? mepProjects
      : mepProjects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="mep-projects">
      <div className="mep-projects-head">
        <div className="mep-projects-top">
          <h2 className="mep-h2">
            Systems we&apos;ve designed and
            <br />
            installed
          </h2>
          <a href="#contact" className="mep-line">
            VIEW ALL PROJECTS
          </a>
        </div>
        <div className="mep-filters" role="group" aria-label="Filter projects by discipline">
          {mepProjectFilters.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                className={active ? "mep-filter mep-filter-active" : "mep-filter"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mep-project-grid">
        {visibleProjects.map((project) => (
          <article key={project.title} className="mep-project-card">
            <div className="mep-project-media">
              <img
                src={project.image}
                alt={project.title}
                className={`mep-project-img mep-project-img-${project.variant}`}
              />
            </div>
            <div className="mep-project-chip">
              <div className="mep-project-chip-head">
                <p className="mep-project-cat">{project.category}</p>
                <h3 className="mep-project-title">{project.title}</h3>
              </div>
              <a href="#contact" className="mep-project-link">
                VIEW PROJECT →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
