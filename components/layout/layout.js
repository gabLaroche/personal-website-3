import React from 'react';
import Head from 'next/head';
import Header from '../header/header';
import Footer from '../footer/footer';
import styles from './layout.module.css';
import mailgo from 'mailgo';
import { useRouter } from 'next/router';
import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect';
import { LayoutProvider } from './layout-context';

function Layout({ children, layout, config }) {
    const { locale } = useRouter();

    mailgo();

    useIsomorphicLayoutEffect(() => {
        document.querySelector('html').setAttribute('lang', locale);
    }, []);

    return (
        <LayoutProvider value={layout?.fields || {}}>
            <div className={styles.layout}>
                <Head>
                    <title>{config?.fields?.title}</title>
                    <meta name="description" content={config?.fields?.description} />
                    <meta name="keywords" content={config?.fields?.keywords?.join(', ')} />
                </Head>
                <Header mainNavigation={layout?.fields?.menu} />
                <main className={styles.main}>{children}</main>
                <Footer footer={layout?.fields?.footer} />
            </div>
        </LayoutProvider>
    );
}

export default Layout;
