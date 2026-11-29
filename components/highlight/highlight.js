import React from 'react';
import classnames from 'classnames';
import Svg from '../svg/svg';
import styles from './highlight.module.css';

export default function Highlight({ children, accent = false }) {
    return (
        <span className={classnames(styles.highlight, accent && styles.accent)}>
            {children}
            <Svg name="squiggle" className={styles.squiggle} />
        </span>
    );
}

export function HighlightLastWord({ text = '' }) {
    const trimmed = text.trim();
    const index = trimmed.lastIndexOf(' ');
    if (index === -1) return <Highlight>{trimmed}</Highlight>;
    const lastWord = trimmed.slice(index + 1);
    const [, word, punctuation] = lastWord.match(/^(.*?)([.!?]*)$/);

    return (
        <>
            {trimmed.slice(0, index + 1)}
            <Highlight>{word}</Highlight>
            {punctuation}
        </>
    );
}
