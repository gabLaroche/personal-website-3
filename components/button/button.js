import React from 'react';
import classnames from 'classnames';
import styles from './button.module.css';
import LocalLink from '../local-link/local-link';
import ExternalLink from '../external-link/external-link';

// Pill-shaped button. `variant` is "light" (white, ink shadow) or "dark"
// (ink, mint shadow); `size="small"` is the 40px back pill.
export default function Button({
    href,
    label,
    children,
    onClick,
    disabled,
    type = 'button',
    variant = 'light',
    size,
    className,
}) {
    const classes = classnames('pop', styles.button, styles[variant], size && styles[size], className);
    const content = children || label;

    if (href && /^(https?:|mailto:)/.test(href)) {
        return <ExternalLink href={href} className={classes}>{content}</ExternalLink>;
    }

    if (href) {
        return (
            <LocalLink href={href}>
                <a className={classes}>{content}</a>
            </LocalLink>
        );
    }

    return (
        <button type={type} onClick={onClick} className={classes} disabled={disabled} aria-disabled={disabled}>
            {content}
        </button>
    );
}
