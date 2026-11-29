import React from 'react';

export default function Svg({name, className, fillColour = '#12211E'}) {
    switch (name) {
        // Redesign decor (from design/pages/*.dc.html)
        case 'squiggle':
            return (
                <svg className={className} aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none">
                    <path d="M4 12c40-8 80-8 120-2s100 6 172-4" fill="none" stroke="#7FE3CF" strokeWidth="8" strokeLinecap="round" />
                </svg>
            );
        case 'smiley':
            return (
                <svg className={className} aria-hidden="true" width="72" height="72" viewBox="0 0 72 72">
                    <circle cx="36" cy="36" r="30" fill="#7FE3CF" stroke="#12211E" strokeWidth="2.5" />
                    <path d="M22 40c4 8 24 8 28 0" fill="none" stroke="#12211E" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="27" cy="29" r="3.5" fill="#12211E" />
                    <circle cx="45" cy="29" r="3.5" fill="#12211E" />
                </svg>
            );
        case 'footer-wave':
            return (
                <svg className={className} aria-hidden="true" viewBox="0 0 1440 24" preserveAspectRatio="none">
                    <path d="M0 24V12c60-16 120-16 180 0s120 16 180 0 120-16 180 0 120 16 180 0 120-16 180 0 120 16 180 0 120-16 180 0 120 16 180 0v12z" fill={fillColour} />
                </svg>
            );
        default: return (
            <p>Invalid SVG name</p>
        )
    }
}
