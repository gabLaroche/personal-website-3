import React from 'react';
import ExternalLink from '../components/external-link/external-link';

// Links written in Contentful markdown: external ones open in a new tab.
function MarkdownLink({ href, title, children }) {
    return <ExternalLink href={href} title={title}>{children}</ExternalLink>;
}

export const markdownRenderers = { link: MarkdownLink };

// Also drops the wrapping <div> and <p>, for markdown placed inside a
// heading or paragraph.
function Passthrough({ children }) {
    return <>{children}</>;
}

export const inlineRenderers = { ...markdownRenderers, root: Passthrough, paragraph: Passthrough };
