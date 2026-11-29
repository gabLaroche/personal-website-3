import React from 'react';
import classnames from 'classnames';
import LocalLink from '../local-link/local-link';
import BrowserFrame from '../browser-frame/browser-frame';
import { CARD_TINTS, CARD_TILTS, pick, firstSentence, contentfulImage } from '../../lib/design';
import styles from './project-card.module.css';

// Tilted project card: tinted top with a mini browser, then name, one-line
// story and tech list. `headingLevel` keeps the outline right on each page.
export default function ProjectCard({ project, index = 0, headingLevel = 3 }) {
    const fields = project?.fields || {};
    const Heading = `h${headingLevel}`;
    const image = fields.mainImage?.fields?.file?.url;
    const blurb = firstSentence(fields.description);
    const tech = fields.stack?.map(skill => skill?.fields?.title).filter(Boolean).join(' · ');

    return (
        <LocalLink href={`/projects/${encodeURIComponent(fields.slug)}`}>
            <a className={classnames('pop', 'tilt', styles.card)} style={{ '--tilt': pick(CARD_TILTS, index) }}>
                <div className={styles.top} style={{ background: pick(CARD_TINTS, index) }}>
                    <BrowserFrame src={contentfulImage(image, { f: 'top', fit: 'fill', w: 760, h: 320 })} alt="" />
                </div>
                <div className={styles.body}>
                    <Heading className={styles.title}>{fields.title}</Heading>
                    {blurb && <p className={styles.blurb}>{blurb}</p>}
                    {tech && <p className={styles.tech}>{tech}</p>}
                </div>
            </a>
        </LocalLink>
    );
}
