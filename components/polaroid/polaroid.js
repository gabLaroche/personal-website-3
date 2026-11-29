import React from 'react';
import classnames from 'classnames';
import styles from './polaroid.module.css';

// White frame with a thick bottom margin and a strip of tape on top.
// `layers` adds tilted coloured cards behind it (portrait style);
// `caption` turns it into the small hobby polaroid.
export default function Polaroid({
    src,
    alt = '',
    tape = 'var(--yellow)',
    tapeTilt = '-5deg',
    tilt = '0deg',
    layers = [],
    well = 'var(--well)',
    caption,
    children,
    className,
}) {
    if (caption !== undefined) {
        return (
            <figure className={classnames('tilt', styles.small, className)} style={{ '--tilt': tilt }}>
                <span className={styles.smallTape} style={{ background: tape, transform: `rotate(${tapeTilt})` }} aria-hidden="true" />
                <div className={styles.smallWell} style={{ background: well }}>
                    {src ? <img className={styles.img} src={src} alt={alt} loading="lazy" /> : children}
                </div>
                <figcaption className={styles.caption}>{caption}</figcaption>
            </figure>
        );
    }

    return (
        <div className={classnames(styles.stack, className)}>
            {layers.map((layer, i) => (
                <div
                    key={i}
                    className={classnames('tilt', styles.layer)}
                    style={{ background: layer.colour, '--tilt': layer.tilt }}
                    aria-hidden="true"
                />
            ))}
            <div className={classnames('tilt', styles.frame)} style={{ '--tilt': tilt }}>
                <div className={styles.well} style={{ background: well }}>
                    {src && <img className={styles.img} src={src} alt={alt} />}
                </div>
            </div>
            <span className={styles.tape} style={{ background: tape, transform: `rotate(${tapeTilt})` }} aria-hidden="true" />
            {children}
        </div>
    );
}
