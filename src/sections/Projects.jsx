/* IOTA - Projects section. Content lives in data/projects.js so publishing a
   new club project only means adding its details and links in one place. */
import { useEffect, useRef, useState } from 'react'
import Card from '../components/Card'
import Section from '../components/Section'
import { PROJECTS } from '../data/projects'
import { getSection } from './manifest'
import styles from './Projects.module.css'

const INTRO =
  'Ideas become real here. Explore what the club is building, inspect the code, and follow each project as it moves from experiment to release.'

const PROJECTS_PER_PAGE = 6

function ProjectCard({ project, number }) {
  return (
    <Card
      className={styles.card}
      tabIndex={0}
      aria-label={`${project.name}: ${project.status}. View project details.`}
    >
      {/* Decorative coordinate mark: a small repeatable project-system signal
          rather than a new graphic language for this one section. */}
      <span className={styles.cornerMark} aria-hidden="true" />

      <div className={styles.cardTop}>
        <div className={styles.meta}>
          <p className={styles.projectNumber}>{number}</p>
          <p className={styles.status}>
            <span aria-hidden="true" />
            {project.status}
          </p>
        </div>
        <h3 className={styles.name}>{project.name}</h3>
      </div>

      <p className={styles.description}>{project.description}</p>

      <div className={styles.details}>
        <div className={styles.stackGroup}>
          <p className={styles.stackLabel}>Built with</p>
          <ul className={styles.stack} aria-label={`${project.name} technology stack`}>
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.links}>
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
            GitHub <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {project.live ? (
          <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live site`}>
            Live site <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </Card>
  )
}

export default function Projects() {
  const [page, setPage] = useState(0)
  const paginationRef = useRef(null)
  const pageCount = Math.ceil(PROJECTS.length / PROJECTS_PER_PAGE)
  const visibleProjects = PROJECTS.slice(
    page * PROJECTS_PER_PAGE,
    (page + 1) * PROJECTS_PER_PAGE,
  )

  const goToPage = (nextPage) => {
    setPage(nextPage)
  }

  useEffect(() => {
    if (page === 0) return
    // The final page is shorter than the others. Keep the viewport anchored to
    // this section when the grid shrinks, instead of letting scroll anchoring
    // reveal the following Teams section.
    paginationRef.current?.scrollIntoView({ block: 'nearest', behavior: 'auto' })
  }, [page])

  return (
    <Section {...getSection('projects')} eyebrow="Built by IOTA" blurb={INTRO}>
      <div className={styles.catalogue}>
        <ul className={styles.grid} aria-live="polite">
        {visibleProjects.map((project, index) => (
          <li key={project.id} className={styles.cell} data-reveal-item>
            <ProjectCard
              project={project}
              number={String(page * PROJECTS_PER_PAGE + index + 1).padStart(2, '0')}
            />
          </li>
        ))}
        </ul>

        {pageCount > 1 ? (
          <nav ref={paginationRef} className={styles.pagination} aria-label="Project pages">
            <p className={styles.paginationHint}>
              Showing {page * PROJECTS_PER_PAGE + 1}–
              {Math.min((page + 1) * PROJECTS_PER_PAGE, PROJECTS.length)} of {PROJECTS.length} projects
            </p>
            <div className={styles.paginationControls}>
              <button
                type="button"
                className={styles.pageButton}
                onClick={() => goToPage(page - 1)}
                disabled={page === 0}
                aria-label="Previous project page"
              >
                <span aria-hidden="true">←</span> Prev
              </button>
              <div className={styles.pageNumbers} aria-label="Choose project page">
                {Array.from({ length: pageCount }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`${styles.pageNumber} ${index === page ? styles.activePage : ''}`}
                    onClick={() => goToPage(index)}
                    aria-current={index === page ? 'page' : undefined}
                    aria-label={`Go to project page ${index + 1}`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={styles.pageButton}
                onClick={() => goToPage(page + 1)}
                disabled={page === pageCount - 1}
                aria-label="Next project page"
              >
                Next <span aria-hidden="true">→</span>
              </button>
            </div>
          </nav>
        ) : null}
      </div>
    </Section>
  )
}
