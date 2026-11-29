import React from 'react';
import ReactMarkdown from 'react-markdown';
import classnames from 'classnames';
import Layout from '../../components/layout/layout';
import Button from '../../components/button/button';
import Pill from '../../components/pill/pill';
import BrowserFrame from '../../components/browser-frame/browser-frame';
import Highlight from '../../components/highlight/highlight';
import Icon from '../../components/icon/icon';
import { getProject } from '../../lib/api';
import { PALE_COLOURS, TILE_TILTS, pick, prettyUrl, contentfulImage } from '../../lib/design';
import { redirectDefaultLocale } from '../../lib/redirect-default-locale';
import { cachePage } from '../../lib/cache';
import styles from '../../styles/Project.module.css';
import { markdownRenderers } from '../../lib/markdown';
import ExternalLink from '../../components/external-link/external-link';

const labelText = label => label?.fields?.title;

function Project({ project }) {
    const image = project.mainImage?.fields?.file?.url;
    const demoLabel = project.demoLabel?.fields?.title;
    const sourceLabel = project.sourceCodeLabel?.fields?.title;
    const hasDemo = demoLabel && project.demoUrl;
    const hasSource = sourceLabel && project.sourceCodeUrl;
    const features = project.sections || [];

    return (
        <Layout layout={project.layout} config={project.meta}>
            <div className={styles.page}>
                <div className={styles.intro}>
                    <Button href="/projects" label={labelText(project.backLabel)} size="small" className={styles.back} />
                    <h1 className={styles.title}><Highlight>{project.title}</Highlight></h1>
                    {project.summary && <p className={styles.summary}>{project.summary}</p>}
                    {(hasDemo || hasSource) && (
                        <div className={styles.actions}>
                            {hasDemo && <Button href={project.demoUrl} label={demoLabel} variant="dark" />}
                            {hasSource && <Button href={project.sourceCodeUrl} label={sourceLabel} />}
                        </div>
                    )}
                </div>

                <div className={styles.screenshot}>
                    <div className={classnames('tilt', styles.layer)} style={{ background: 'var(--lilac-pale)', '--tilt': '1.5deg' }} aria-hidden="true" />
                    <div className={classnames('tilt', styles.layer)} style={{ background: 'var(--yellow)', '--tilt': '-1deg' }} aria-hidden="true" />
                    <BrowserFrame size="large" src={contentfulImage(image, { f: 'top', fit: 'fill', w: 1600, h: 800 })} alt={project.mainImage?.fields?.description || ''} />
                    <Icon name="bug-fill" className={styles.bug} />
                </div>

                <div className={styles.columns}>
                    <article className={styles.story}>
                        {project.description && (
                            <>
                                <h2 className={styles.sectionTitle}>{labelText(project.storyLabel)}</h2>
                                <ReactMarkdown className={styles.markdown} source={project.description} renderers={markdownRenderers} />
                            </>
                        )}
                        {features.length > 0 && (
                            <>
                                <h2 className={classnames(styles.sectionTitle, styles.featuresTitle)}>{labelText(project.featuresLabel)}</h2>
                                <ul className={styles.features}>
                                    {features.map((section, i) => (
                                        <li
                                            key={section.sys.id}
                                            className={classnames('tilt', styles.feature)}
                                            style={{ background: pick(PALE_COLOURS, i), '--tilt': pick(TILE_TILTS, i) }}
                                        >
                                            <strong className={styles.featureTitle}>{section.fields?.title?.fields?.title}</strong>
                                            {section.fields?.text && (
                                                <ReactMarkdown className={styles.featureText} source={section.fields.text} renderers={markdownRenderers} />
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </article>

                    <aside className={styles.aside}>
                        <div className={classnames('tilt', styles.asideCard)} style={{ '--tilt': '1deg' }}>
                            {project.stack?.length > 0 && (
                                <div className={styles.asideGroup}>
                                    <h2 className={styles.asideTitle}>{project.stackLabel?.fields?.title}</h2>
                                    <ul className={styles.tags}>
                                        {project.stack.map((skill, i) => (
                                            <li key={skill.sys.id}>
                                                <Pill colour={pick(PALE_COLOURS, i)}>{skill.fields?.title}</Pill>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {project.type && labelText(project.typeLabel) && (
                                <div className={classnames(styles.asideGroup, styles.typeGroup)}>
                                    <h2 className={styles.asideTitle}>{labelText(project.typeLabel)}</h2>
                                    <p className={styles.typeText}>{project.type}</p>
                                </div>
                            )}
                            {(project.demoUrl || project.sourceCodeUrl) && (
                                <div className={styles.asideGroup}>
                                    <h2 className={styles.asideTitle}>{labelText(project.linksLabel)}</h2>
                                    <ul className={styles.links}>
                                        {project.demoUrl && <li><ExternalLink href={project.demoUrl}>{prettyUrl(project.demoUrl)}</ExternalLink></li>}
                                        {project.sourceCodeUrl && <li><ExternalLink href={project.sourceCodeUrl}>{prettyUrl(project.sourceCodeUrl)}</ExternalLink></li>}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </Layout>
    );
}

export default Project;

export async function getServerSideProps(context) {
    const redirect = redirectDefaultLocale(context);
    if (redirect) return redirect;
    const { params, locale, res } = context;
    const project = await getProject(params.slug, locale);
    if (!project) return { notFound: true };
    cachePage(res);

    return {
        props: { project },
    };
}
