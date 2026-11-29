import React from 'react';
import ReactMarkdown from 'react-markdown';
import classnames from 'classnames';
import Layout from '../components/layout/layout';
import Button from '../components/button/button';
import Pill from '../components/pill/pill';
import Polaroid from '../components/polaroid/polaroid';
import { HighlightLastWord } from '../components/highlight/highlight';
import { getPage, getAllEntries } from '../lib/api';
import { PALE_COLOURS, pick, splitFirstParagraph, contentfulImage } from '../lib/design';
import { redirectDefaultLocale } from '../lib/redirect-default-locale';
import { cachePage } from '../lib/cache';
import styles from '../styles/About.module.css';
import { inlineRenderers as inline, markdownRenderers } from '../lib/markdown';
import Icon from '../components/icon/icon';


const HOBBY_STYLES = [
    { tape: 'var(--yellow)', well: 'var(--blue-pale)', tilt: '-2deg' },
    { tape: 'var(--mint-bright)', well: 'var(--pink-pale)', tilt: '1.5deg' },
    { tape: 'var(--peach)', well: 'var(--lilac-pale)', tilt: '-1deg' },
];

export default function AboutPage({ content, skills }) {
    const photo = content.aboutMeImage?.fields;
    const [lead, story] = splitFirstParagraph(content.aboutMeText);
    const hobbies = content.hobbies || [];
    const versions = content.versions || [];
    const sourceLabel = content.sourceCodeLabel?.fields?.title;

    return (
        <Layout layout={content.layout} config={content.meta}>
            <div className={styles.page}>
                <section className={styles.intro}>
                    <div className={styles.introText}>
                        <h1 className={styles.title}><HighlightLastWord text={content.title} /></h1>
                        {lead && (
                            <p className={styles.lead}>
                                <ReactMarkdown source={lead} renderers={inline} />
                            </p>
                        )}
                    </div>
                    <div className={styles.photo}>
                        <Polaroid
                            className={styles.polaroid}
                            src={contentfulImage(photo?.file?.url, { w: 560, h: 640, fit: 'fill', f: 'face' })}
                            alt={photo?.description || ''}
                            tilt="-2deg"
                            tape="var(--mint-bright)"
                            tapeTilt="4deg"
                            layers={[
                                { colour: 'var(--pink-pale)', tilt: '-7deg' },
                                { colour: 'var(--mint)', tilt: '4deg' },
                            ]}
                        >
                            <Icon name="bug-fill" className={styles.photoBug} />
                        </Polaroid>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{content.aboutMeTitle}</h2>
                    <div className={styles.body}>
                        {story && <ReactMarkdown className={styles.markdown} source={story} renderers={markdownRenderers} />}
                        {skills.length > 0 && (
                            <ul className={styles.tags}>
                                {skills.map((skill, i) => (
                                    <li key={skill.sys.id}>
                                        <Pill colour={pick(PALE_COLOURS, i)} className={styles.tag}>{skill.fields.title}</Pill>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>

                {hobbies.length > 0 && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>{content.hobbiesTitle}</h2>
                        <ul className={styles.hobbies}>
                            {hobbies.map((hobby, i) => {
                                const image = hobby.fields.image?.fields;
                                return (
                                    <li key={hobby.sys.id}>
                                        <Polaroid
                                            caption={hobby.fields.caption}
                                            src={image ? contentfulImage(image.file?.url, { w: 480, h: 480, fit: 'fill' }) : undefined}
                                            alt={image?.description || ''}
                                            {...pick(HOBBY_STYLES, i)}
                                            tapeTilt="-4deg"
                                        >
                                            <Icon name={hobby.fields.icon} />
                                        </Polaroid>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                )}

                {content.aboutThisWebsiteTitle && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>{content.aboutThisWebsiteTitle}</h2>
                        <div className={styles.body}>
                            {content.aboutThisWebsiteText && (
                                <ReactMarkdown className={styles.markdown} source={content.aboutThisWebsiteText} renderers={markdownRenderers} />
                            )}
                            {versions.length > 0 && (
                                <ol className={styles.timeline}>
                                    {versions.map((item, i) => {
                                        const isCurrent = i === versions.length - 1;
                                        return (
                                            <li
                                                key={item.sys.id}
                                                className={classnames(styles.version, isCurrent && 'tilt', isCurrent && styles.currentVersion)}
                                                style={isCurrent ? { '--tilt': '-0.5deg' } : undefined}
                                            >
                                                <span className={styles.versionNumber}>{item.fields.version}</span>
                                                <span className={styles.versionText}>{item.fields.text}</span>
                                            </li>
                                        );
                                    })}
                                </ol>
                            )}
                            {sourceLabel && content.sourceCodeUrl && (
                                <Button href={content.sourceCodeUrl} label={sourceLabel} className={styles.repoButton}>
                                    <Icon name="github-line" className={styles.buttonIcon} />
                                    {sourceLabel}
                                </Button>
                            )}
                        </div>
                    </section>
                )}
            </div>
        </Layout>
    );
}

export async function getServerSideProps(context) {
    const redirect = redirectDefaultLocale(context);
    if (redirect) return redirect;
    const { locale, res } = context;
    const [content, skills] = await Promise.all([
        getPage('aboutPage', locale),
        getAllEntries('skill', locale, 1),
    ]);
    cachePage(res);
    return {
        props: { content, skills },
    };
}
