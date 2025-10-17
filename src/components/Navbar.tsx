'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/about-jaccs', label: 'About Jaccs' },
        { href: '/life-at-jaccs', label: 'Life at Jaccs' },
        { href: '/career', label: 'Career' },
        { href: '/qa', label: 'Q&A' },
    ];

    return (
        <header className="bg-white shadow-md w-full">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-green-700">Jaccs</h1>
                <nav className="space-x-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-green-600 hover:text-green-800 font-medium ${pathname === link.href ? 'underline' : ''
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}