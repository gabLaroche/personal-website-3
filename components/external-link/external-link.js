import React from 'react';
import { useRouter } from 'next/router';
import { getCopy } from '../../lib/copy';
import { externalLinkProps, isExternalUrl } from '../../lib/links';

// <a> that opens other sites in a new tab and tells screen readers so.
// Same-site and mailto: links render as a plain <a>.
export default function ExternalLink({ href, children, 'aria-label': ariaLabel, ...props }) {
    const { locale } = useRouter();

    if (!isExternalUrl(href)) {
        return <a href={href} aria-label={ariaLabel} {...props}>{children}</a>;
    }

    const newTab = getCopy(locale).common.newTab;

    // aria-label replaces the link's content for screen readers, so the
    // notice has to go in the label itself.
    if (ariaLabel) {
        return (
            <a href={href} aria-label={`${ariaLabel} ${newTab}`} {...props} {...externalLinkProps(href)}>
                {children}
            </a>
        );
    }

    return (
        <a href={href} {...props} {...externalLinkProps(href)}>
            {children}
            <span className="visually-hidden"> {newTab}</span>
        </a>
    );
}
