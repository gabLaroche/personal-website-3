import React from 'react';
import ReactMarkdown from 'react-markdown';
import Svg from '../svg/svg';
import styles from './footer.module.css';
import { inlineRenderers as inline } from '../../lib/markdown';
import Icon, { socialIconName } from '../icon/icon';
import ExternalLink from '../external-link/external-link';


function Footer({ footer }) {
    const fields = footer?.fields || {};

    return (
        <footer className={styles.footer}>
            <Svg name="footer-wave" className={styles.wave} />
            <div className={styles.container}>
                <p className={styles.text}>
                    {fields.copyright}
                    {fields.copyright && fields.sourceCode && ' · '}
                    {fields.sourceCode && <ReactMarkdown source={fields.sourceCode} renderers={inline} />}
                </p>
                <ul className={styles.social}>
                    {fields.socialMediaLinks?.map((link, i) => (
                        <li key={i}>
                            <ExternalLink href={link.fields.url} aria-label={link.fields.title} className={styles.icon}>
                                <Icon name={socialIconName(link)} />
                            </ExternalLink>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}

export default Footer;
