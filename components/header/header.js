import React from 'react';
import classnames from 'classnames';
import { useRouter } from 'next/router';
import LocalLink from '../local-link/local-link';
import { getCopy, normalizeLocale } from '../../lib/copy';
import styles from './header.module.css';

function Header({ mainNavigation }) {
    const { locale: routerLocale, asPath } = useRouter();
    const fields = mainNavigation?.fields || {};
    const locale = normalizeLocale(routerLocale);
    const otherLocale = locale === 'fr' ? 'en' : 'fr';
    const currentPath = `/${locale}${asPath.split(/[?#]/)[0]}`.replace(/\/$/, '');

    const isCurrent = (url = '') => {
        const target = url.replace(/\/$/, '');
        return currentPath === target || currentPath.startsWith(`${target}/`);
    };

    const switchLanguage = () => {
        const { pathname } = window.location;
        const prefix = `/${routerLocale}`;
        const rest = pathname === prefix || pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname;
        window.location.replace(`/${otherLocale}${rest}`);
    };

    return (
        <header className={styles.header}>
            <LocalLink href="/">
                <a className={styles.name}>Gabriel Laroche</a>
            </LocalLink>
            <nav aria-label={getCopy(locale).common.mainNav} className={styles.menu}>
                {fields.navigation?.map((link, i) => {
                    const { url, title } = link.fields;
                    const current = isCurrent(url);
                    const props = {
                        className: classnames(styles.link, current && styles.current),
                        'aria-current': current ? 'page' : undefined,
                    };

                    return url.includes('mailto') ? (
                        <a key={i} href={url} {...props}>{title}</a>
                    ) : (
                        <LocalLink key={i} href={url}>
                            <a {...props}>{title}</a>
                        </LocalLink>
                    );
                })}
                {otherLocale && (
                    <button
                        type="button"
                        className={classnames(styles.link, styles.lang)}
                        onClick={switchLanguage}
                        lang={otherLocale}
                        title={fields.switchLanguageLabel}
                    >
                        {otherLocale.toUpperCase()}
                        {/* The accessible name must contain the visible "FR"/"EN" (WCAG 2.5.3). */}
                        {fields.switchLanguageLabel && (
                            <span className="visually-hidden"> – {fields.switchLanguageLabel}</span>
                        )}
                    </button>
                )}
            </nav>
        </header>
    );
}

export default Header;
