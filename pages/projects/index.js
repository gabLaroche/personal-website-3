import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/layout/layout';
import Pill from '../../components/pill/pill';
import ProjectCard from '../../components/project-card/project-card';
import { HighlightLastWord } from '../../components/highlight/highlight';
import { getPage, getAllEntries, getProjects } from '../../lib/api';
import { PALE_COLOURS, pick } from '../../lib/design';
import { redirectDefaultLocale } from '../../lib/redirect-default-locale';
import { cachePage } from '../../lib/cache';
import styles from '../../styles/Projects.module.css';

const skillSlugs = project => project?.fields?.stack?.map(skill => skill?.fields?.slug) || [];
const readFilter = query => (typeof query === 'string' && query !== '' ? query.split(',')[0] : null);

export default function ProjectsPage({ content, projects, skills, initialFilter }) {
    const router = useRouter();
    const [filter, setFilter] = useState(initialFilter);

    useEffect(() => {
        setFilter(readFilter(router.query.filter));
    }, [router.query.filter]);

    const pickFilter = slug => {
        setFilter(slug);
        router.replace(
            { pathname: '/projects', query: slug ? { filter: slug } : {} },
            undefined,
            { shallow: true, scroll: false }
        );
    };

    const usedSkills = skills.filter(skill => projects.some(project => skillSlugs(project).includes(skill.fields.slug)));
    const visibleProjects = filter ? projects.filter(project => skillSlugs(project).includes(filter)) : projects;
    const count = visibleProjects.length;
    const resultsText = count === 0
        ? content.emptyFilterMessage
        : (count === 1 ? content.resultCountOne : content.resultCountOther)?.replace('{count}', count);

    return (
        <Layout layout={content.layout} config={content.meta}>
            <div className={styles.page}>
                <div className={styles.intro}>
                    <h1 className={styles.title}><HighlightLastWord text={content.title} /></h1>
                    {content.intro && <p className={styles.lead}>{content.intro}</p>}
                </div>

                <p className="visually-hidden" role="status">{resultsText}</p>

                <div role="group" aria-label={content.filterSkillsLabel} className={styles.filters}>
                    <Pill size="large" pressed={!filter} onClick={() => pickFilter(null)}>
                        {content.allFilterLabel}
                    </Pill>
                    {usedSkills.map((skill, i) => (
                        <Pill
                            key={skill.sys.id}
                            size="large"
                            colour={pick(PALE_COLOURS, i)}
                            pressed={filter === skill.fields.slug}
                            onClick={() => pickFilter(skill.fields.slug)}
                        >
                            {skill.fields.title}
                        </Pill>
                    ))}
                </div>

                {visibleProjects.length > 0 ? (
                    <ul className={styles.grid}>
                        {visibleProjects.map((project, i) => (
                            <li key={project.sys.id}>
                                <ProjectCard project={project} index={i} headingLevel={2} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={styles.empty}>{content.emptyFilterMessage}</p>
                )}
            </div>
        </Layout>
    );
}

export async function getServerSideProps(context) {
    const redirect = redirectDefaultLocale(context);
    if (redirect) return redirect;
    const { locale, query, res } = context;
    const [content, projects, skills] = await Promise.all([
        getPage('projectsPage', locale),
        getProjects(locale),
        getAllEntries('skill', locale, 1),
    ]);
    cachePage(res);
    return {
        props: { content, projects, skills, initialFilter: readFilter(query.filter) },
    };
}
