import React from 'react';
import classnames from 'classnames';
import styles from './browser-frame.module.css';

// Mini browser window: three coloured dots above a screenshot well.
export default function BrowserFrame({ src, alt = '', size = 'small' }) {
    return (
        <div className={classnames(styles.frame, styles[size])}>
            <div className={styles.bar} aria-hidden="true">
                <span className={styles.dot} style={{ background: 'var(--peach)' }} />
                <span className={styles.dot} style={{ background: 'var(--yellow)' }} />
                <span className={styles.dot} style={{ background: 'var(--mint-bright)' }} />
            </div>
            <div className={styles.well}>
                {src && <img className={styles.img} src={src} alt={alt} loading="lazy" />}
            </div>
        </div>
    );
}
