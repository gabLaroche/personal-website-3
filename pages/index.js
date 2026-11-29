import React from 'react';
import ReactMarkdown from 'react-markdown';
import Layout from '../components/layout/layout';
import Button from '../components/button/button';
import Pill from '../components/pill/pill';
import Polaroid from '../components/polaroid/polaroid';
import ProjectCard from '../components/project-card/project-card';
import Highlight from '../components/highlight/highlight';
import Svg from '../components/svg/svg';
import Icon from '../components/icon/icon';
import { getPage } from '../lib/api';
import { PALE_COLOURS, pick, contentfulImage } from '../lib/design';
import { redirectDefaultLocale } from '../lib/redirect-default-locale';
import { cachePage } from '../lib/cache';
import styles from '../styles/Home.module.css';
import { inlineRenderers as inline, markdownRenderers } from '../lib/markdown';


// Only the last bold phrase of the hero title gets the accent and squiggle;
// earlier ones are shown as plain text. Punctuation right after it is pulled
// out so it can stay on the same line as the highlight.
function heroTitle(source = '') {
    const bold = /(\*\*|__)(.+?)\1/g;
    const count = (source.match(bold) || []).length;
    let seen = 0;
    let trailing = '';
    const markdown = source.replace(new RegExp(`${bold.source}([.!?]*)`, 'g'), (match, marker, text, punctuation) => {
        if (++seen < count) return text + punctuation;
        trailing = punctuation;
        return `${marker}${text}${marker}`;
    });
    return { markdown, trailing };
}

function heroRenderers(trailing) {
    function AccentHighlight({ children }) {
        return (
            <span className={styles.nowrap}>
                <Highlight accent>{children}</Highlight>
                {trailing}
            </span>
        );
    }
    return { ...inline, strong: AccentHighlight };
}

function Home({ content }) {
    const avatar = content.avatar?.fields;
    const title = heroTitle(content.title);

    return (
        <Layout layout={content.layout} config={content.meta}>
            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <h1 className={styles.title}>
                        <ReactMarkdown source={title.markdown} renderers={heroRenderers(title.trailing)} />
                    </h1>
                    <p className={styles.lead}>{content.heroLead}</p>
                </div>
                <div className={styles.heroPortrait}>
                    <Polaroid
                        src={contentfulImage(avatar?.file?.url, { w: 600, h: 700, fit: 'fill', f: 'face' })}
                        alt={avatar?.description || content.layout?.fields?.menu?.fields?.siteName || ''}
                        tilt="2deg"
                        layers={[
                            { colour: 'var(--lilac-pale)', tilt: '7deg' },
                            { colour: 'var(--mint)', tilt: '-4deg' },
                        ]}
                    >
                        {content.locationSticker && <span className={styles.sticker}>{content.locationSticker}</span>}
                        <Icon name="bug-fill" className={styles.heroBug} />
                    </Polaroid>
                </div>
            </section>

            <section className={styles.projects}>
                <div className={styles.projectsHeader}>
                    <h2 className={styles.sectionTitle}>{content.featuredProjectsTitle}</h2>
                    <Button href={content.viewAllProjectsButtonUrl} label={content.viewAllProjectsButtonLabel} />
                </div>
                <ul className={styles.cards}>
                    {content.featuredProjects?.map((project, i) => (
                        <li key={project.sys.id}>
                            <ProjectCard project={project} index={i} />
                        </li>
                    ))}
                </ul>
            </section>

            <section className={styles.about}>
                <Svg name="smiley" className={styles.smiley} />
                <h2 className={styles.sectionTitle}>{content.aboutTitle}</h2>
                <div className={styles.aboutBody}>
                    <p className={styles.aboutIntro}>{content.aboutIntro}</p>
                    <div className={styles.skills}>
                        <h3 className={styles.skillsTitle}>{content.skillsTitle}</h3>
                        <ul className={styles.pills}>
                            {content.featuredSkills?.map((skill, i) => (
                                <li key={skill.sys.id}>
                                    <Pill
                                        size="large"
                                        colour={pick(PALE_COLOURS, i)}
                                        href={{ pathname: '/projects', query: { filter: skill.fields.slug } }}
                                    >
                                        {skill.fields.title}
                                    </Pill>
                                </li>
                            ))}
                        </ul>
                        {content.skillUpsell && <p className={styles.hint}>{content.skillUpsell}</p>}
                    </div>
                    {content.hobbiesText && <p className={styles.hobbies}>{content.hobbiesText}</p>}
                    {content.aboutMeText && (
                        <ReactMarkdown className={styles.aboutLink} source={content.aboutMeText} renderers={markdownRenderers} />
                    )}
                </div>
            </section>
        </Layout>
    );
}

export async function getServerSideProps(context) {
    const redirect = redirectDefaultLocale(context);
    if (redirect) return redirect;
    const { locale, res } = context;
    const content = await getPage('homepage', locale);
    cachePage(res);
    return {
        props: { content },
    };
}

export default Home;
