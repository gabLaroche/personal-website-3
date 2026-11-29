import React from 'react';
import ReactMarkdown from 'react-markdown';
import classnames from 'classnames';
import Layout from '../components/layout/layout';
import Button from '../components/button/button';
import Pill from '../components/pill/pill';
import Polaroid from '../components/polaroid/polaroid';
import { HighlightLastWord } from '../components/highlight/highlight';
import { getPage, getAllEntries } from '../lib/api';
import { getCopy, SITE_REPO_URL } from '../lib/copy';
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

export default function AboutPage({ content, skills, locale }) {
    const copy = getCopy(locale).about;
    const photo = content.aboutMeImage?.fields;
    const [lead, story] = splitFirstParagraph(content.aboutMeText);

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

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{copy.hobbiesTitle}</h2>
                    <ul className={styles.hobbies}>
                        {copy.hobbies.map((hobby, i) => (
                            <li key={hobby.text}>
                                <Polaroid caption={hobby.text} {...pick(HOBBY_STYLES, i)} tapeTilt="-4deg">
                                    <Icon name={hobby.icon} />
                                </Polaroid>
                            </li>
                        ))}
                    </ul>
                </section>

                {content.aboutThisWebsiteTitle && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>{content.aboutThisWebsiteTitle}</h2>
                        <div className={styles.body}>
                            {content.aboutThisWebsiteText && (
                                <ReactMarkdown className={styles.markdown} source={content.aboutThisWebsiteText} renderers={markdownRenderers} />
                            )}
                            <ol className={styles.timeline}>
                                {copy.timeline.map((item, i) => {
                                    const isCurrent = i === copy.timeline.length - 1;
                                    return (
                                        <li
                                            key={item.version}
                                            className={classnames(styles.version, isCurrent && 'tilt', isCurrent && styles.currentVersion)}
                                            style={isCurrent ? { '--tilt': '-0.5deg' } : undefined}
                                        >
                                            <span className={styles.versionNumber}>{item.version}</span>
                                            <span className={styles.versionText}>{item.text}</span>
                                        </li>
                                    );
                                })}
                            </ol>
                            <Button href={SITE_REPO_URL} label={copy.sourceButton} className={styles.repoButton}>
                                <Icon name="github-line" className={styles.buttonIcon} />
                                {copy.sourceButton}
                            </Button>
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
        props: { content, skills, locale },
    };
}
