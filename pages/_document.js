import Document, { Html, Head, Main, NextScript } from 'next/document'
import React from 'react';

class MyDocument extends Document {
    render() {
        return (
            <Html>
                <Head>
                    {/* The two Excon weights visible on first paint: H1s (900) and body text (400). */}
                    <link rel="preload" href="/fonts/Excon-Black.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
                    <link rel="preload" href="/fonts/Excon-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
                    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
                    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
                    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
                    <link rel="manifest" href="/site.webmanifest" />
                    <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#013355" />
                    <meta name="msapplication-TileColor" content="#defff9" />
                    <meta name="theme-color" content="#defff9" />
                    <script defer src="https://cloud.umami.is/script.js" data-website-id="30603847-5ab5-474b-962d-719afb1a9f59"></script>
                </Head>
                <body>
                    <Main />
                    <NextScript />
                </body>
            </Html>
        )
    }
}

export default MyDocument
