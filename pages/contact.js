import React, { useState, useRef } from 'react';
import axios from 'axios';
import classnames from 'classnames';
import Layout from '../components/layout/layout';
import Button from '../components/button/button';
import Pill from '../components/pill/pill';
import { HighlightLastWord } from '../components/highlight/highlight';
import { getPage } from '../lib/api';
import { PALE_COLOURS, pick } from '../lib/design';
import { redirectDefaultLocale } from '../lib/redirect-default-locale';
import { cachePage } from '../lib/cache';
import styles from '../styles/Contact.module.css';
import Icon, { socialIconName } from '../components/icon/icon';

export default function ContactPage({ content }) {
    const statusRef = useRef(null);
    const nameRef = useRef(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [text, setText] = useState('');
    const [website, setWebsite] = useState(''); // honeypot, see pages/api/contact.js
    const [status, setStatus] = useState('idle'); // idle | loading | sent | error
    const socialLinks = content.layout?.fields?.footer?.fields?.socialMediaLinks || [];
    const isLoading = status === 'loading';

    const sendForm = (event) => {
        event.preventDefault();

        if (name === '' || email === '' || text === '' || isLoading) {
            return;
        }
        setStatus('loading');

        axios.post('/api/contact', { name, email, text, website })
            .then(() => {
                setStatus('sent');
                setName('');
                setEmail('');
                setText('');
                window.requestAnimationFrame(() => statusRef.current?.focus());
            })
            .catch(() => setStatus('error'));
    };

    // The sent message (and its button) unmounts, so put focus back on the form.
    const sendAnother = () => {
        setStatus('idle');
        window.requestAnimationFrame(() => nameRef.current?.focus());
    };

    return (
        <Layout layout={content.layout} config={content.meta}>
            <div className={styles.page}>
                <div className={styles.intro}>
                    <h1 className={styles.title}><HighlightLastWord text={content.title} /></h1>
                    {content.intro && <p className={styles.lead}>{content.intro}</p>}
                    {socialLinks.length > 0 && (
                        <div className={styles.social}>
                            {content.socialLabel && <p className={styles.findMe}>{content.socialLabel}</p>}
                            <ul className={styles.socialList}>
                                {socialLinks.map((link, i) => (
                                    <li key={link.sys.id}>
                                        <Pill href={link.fields.url} external size="large" colour={pick(PALE_COLOURS, i * 3)} className={styles.socialPill}>
                                            <Icon name={socialIconName(link)} />
                                            {link.fields.title}
                                        </Pill>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className={styles.formArea}>
                    <div className={classnames('tilt', styles.layer)} style={{ '--tilt': '2deg' }} aria-hidden="true" />
                    <div className={classnames('tilt', styles.card)} style={{ '--tilt': '-0.5deg' }}>
                        {status === 'sent' ? (
                            <div className={styles.sent} role="status" tabIndex={-1} ref={statusRef}>
                                <h2 className={styles.sentTitle}>{content.success}</h2>
                                {content.successText && <p className={styles.sentText}>{content.successText}</p>}
                                <Button label={content.sendAnotherButton?.fields?.title} onClick={sendAnother} className={styles.submit} />
                            </div>
                        ) : (
                            <form className={styles.form} onSubmit={sendForm}>
                                <div className={styles.row}>
                                    <label className={classnames(styles.label, styles.half)}>
                                        {content.nameField?.fields?.title}
                                        <input
                                            className={styles.field}
                                            type="text"
                                            name="name"
                                            ref={nameRef}
                                            autoComplete="name"
                                            required
                                            value={name}
                                            onChange={event => setName(event.target.value)}
                                        />
                                    </label>
                                    <label className={classnames(styles.label, styles.half)}>
                                        {content.emailField?.fields?.title}
                                        <input
                                            className={styles.field}
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            required
                                            value={email}
                                            onChange={event => setEmail(event.target.value)}
                                        />
                                    </label>
                                </div>
                                <div className={styles.honeypot} aria-hidden="true">
                                    <input
                                        type="text"
                                        name="website"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={website}
                                        onChange={event => setWebsite(event.target.value)}
                                    />
                                </div>
                                <label className={styles.label}>
                                    {content.messageField?.fields?.title}
                                    <textarea
                                        className={classnames(styles.field, styles.textarea)}
                                        name="message"
                                        rows={5}
                                        required
                                        value={text}
                                        onChange={event => setText(event.target.value)}
                                    />
                                </label>
                                {status === 'error' && (
                                    <p className={styles.error} role="alert">
                                        <Icon name="error-warning-line" className={styles.errorIcon} />
                                        {content.error}
                                    </p>
                                )}
                                <Button
                                    type="submit"
                                    variant="dark"
                                    disabled={isLoading}
                                    label={isLoading ? content.loading : content.sendFormButton?.fields?.title}
                                    className={styles.submit}
                                />
                            </form>
                        )}
                    </div>
                    <Icon name="bug-fill" className={styles.bug} />
                </div>
            </div>
        </Layout>
    );
}

export async function getServerSideProps(context) {
    const redirect = redirectDefaultLocale(context);
    if (redirect) return redirect;
    const { locale, res } = context;
    const content = await getPage('contactPage', locale);
    cachePage(res);
    return {
        props: { content },
    };
}
