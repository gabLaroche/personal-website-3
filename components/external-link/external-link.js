import React from 'react';
import { useLayoutFields } from '../layout/layout-context';
import { externalLinkProps, isExternalUrl } from '../../lib/links';

export default function ExternalLink({ href, children, 'aria-label': ariaLabel, ...props }) {
    const { newTabLabel } = useLayoutFields();

    if (!isExternalUrl(href)) {
        return <a href={href} aria-label={ariaLabel} {...props}>{children}</a>;
    }

    // aria-label replaces the link's content for screen readers, so the
    // notice has to go in the label itself.
    if (ariaLabel) {
        return (
            <a href={href} aria-label={newTabLabel ? `${ariaLabel} ${newTabLabel}` : ariaLabel} {...props} {...externalLinkProps(href)}>
                {children}
            </a>
        );
    }

    return (
        <a href={href} {...props} {...externalLinkProps(href)}>
            {children}
            {newTabLabel && <span className="visually-hidden"> {newTabLabel}</span>}
        </a>
    );
}
