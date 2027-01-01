"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { roles, skillGroups, tools } from "@/data/experience";
import styles from "./Experience.module.css";

type Tab = { id: string; label: string; note: string; panel: ReactNode; layout: string | undefined };

const tabs: Tab[] = [
  ...roles.map((role) => ({
    id: role.id,
    label: role.company,
    note: role.period,
    layout: styles.role,
    panel: (
      <>
        <div className={styles.roleHeader}>
          <h3 className="display">{role.title}</h3>
          <strong>{role.subtitle}</strong>
          <p>{role.summary}</p>
        </div>
        <ul className={styles.duties}>
          {role.duties.map((duty) => (
            <li key={duty}>{duty}</li>
          ))}
        </ul>
      </>
    ),
  })),
  {
    id: "skills",
    label: "Skills",
    note: "I grew over time",
    layout: styles.skills,
    panel: skillGroups.map((group) => (
      <div key={group.title} className={styles.group}>
        <h3>{group.title}</h3>
        <ul>
          {group.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    )),
  },
  {
    id: "tools",
    label: "Tools",
    note: "What I work with",
    layout: styles.tools,
    panel: tools.map((tool) => (
      <figure key={tool.name} className={styles.tool}>
        <Image src={`/images/tools/${tool.icon}.png`} alt={`${tool.name} logo`} width={28} height={28} />
        <figcaption>{tool.name}</figcaption>
      </figure>
    )),
  },
];

export function Experience() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function moveWithArrows(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className={styles.section} id="experience">
      <h2 className={`display ${styles.title}`}>My Experience</h2>
      <div className={styles.columns}>
        <div className={styles.tabs} role="tablist" aria-orientation="vertical" aria-label="Experience">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={index === active}
              aria-controls={`panel-${tab.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onKeyDown={moveWithArrows}
            >
              {tab.label}
              <small>{tab.note}</small>
            </button>
          ))}
        </div>

        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={index !== active}
            className={tab.layout}
          >
            {tab.panel}
          </div>
        ))}
      </div>
    </section>
  );
}
