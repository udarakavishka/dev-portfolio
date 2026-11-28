import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Barricade from '@/components/Barricade';
import styles from '@/app/blog/blog.module.css';

export const metadata: Metadata = {
    title: 'Page not found',
    robots: { index: false, follow: true },
};

const links = [
    { href: '/blog', label: 'Blog' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#research', label: 'Research' },
    { href: '/#contact', label: 'Contact' },
];

export default function NotFound() {
    return (
        <>
            <Navbar />
            <main className={styles.blog}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <div className={styles.meta}>
                            <span>/404</span>
                            <span className={styles.metaRule} aria-hidden="true" />
                            <span>Nothing at this address</span>
                        </div>
                        <div className={styles.headGrid}>
                            <div className={styles.titleCol}>
                                <h1 className={styles.title}>
                                    <span className={styles.lineOne}>Page not</span>
                                    <span className={styles.lineTwo}>found</span>
                                </h1>
                                <p className={styles.subtitle}>
                                    This page doesn&apos;t exist, or it moved when the site switched from udaradev.me
                                    to udarakavishka.com. Try one of these instead.
                                </p>
                                <nav
                                    aria-label="Suggested pages"
                                    style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}
                                >
                                    <Link href="/" className="btn-solid">
                                        Home
                                        <ArrowUpRight size={16} aria-hidden="true" />
                                    </Link>
                                    {links.map((link) => (
                                        <Link key={link.href} href={link.href} className="pill-button">
                                            {link.label}
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statNum}>404</span>
                                <span className={styles.statLabel}>Route not found</span>
                                <a href="mailto:hello@udarakavishka.com" className={styles.feedLink}>
                                    Report a broken link
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </header>
                </div>
                <Barricade from="404" to="home" />
            </main>
        </>
    );
}
