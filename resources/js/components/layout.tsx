import { Link, router, usePage } from '@inertiajs/react';
import { ReactNode, useState } from 'react';

interface AuthUser {
    id: number;
    nama_pengguna: string;
    username: string;
    email: string;
}

export default function Layout({ children }: { children: ReactNode }) {
    const { auth } = usePage().props as { auth?: { user: AuthUser | null } };
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <nav className="lg-regular sticky top-0 z-30 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-8">
                            <Link
                                href="/"
                                className="flex-shrink-0 flex items-center font-bold text-xl text-gray-800 dark:text-white"
                            >
                                Resep Masakan
                            </Link>
                            <div className="hidden md:flex items-center gap-6">
                                <Link
                                    href="/"
                                    className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                >
                                    Beranda
                                </Link>
                                <Link
                                    href="/resep"
                                    className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                >
                                    Resep
                                </Link>
                                <Link
                                    href="/kategori"
                                    className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                >
                                    Kategori
                                </Link>
                            </div>
                        </div>

                        <div className="hidden md:flex items-center gap-4">
                            {auth?.user ? (
                                <>
                                    <Link
                                        href="/resep/create"
                                        className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        + Tambah Resep
                                    </Link>
                                    <Link
                                        href="/profile"
                                        className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-200 dark:hover:text-white"
                                    >
                                        {auth.user.nama_pengguna}
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                                    >
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex items-center md:hidden">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                                aria-label="Toggle menu"
                            >
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {mobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden lg-regular px-4 py-4 space-y-2 border-t border-white/10 shadow-lg">
                        <Link href="/" className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                            Beranda
                        </Link>
                        <Link href="/resep" className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                            Resep
                        </Link>
                        <Link href="/kategori" className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                            Kategori
                        </Link>
                        <div className="pt-2 border-t border-gray-100 dark:border-gray-700 space-y-2">
                            {auth?.user ? (
                                <>
                                    <Link href="/resep/create" className="block py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                                        + Tambah Resep
                                    </Link>
                                    <Link href="/profile" className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                                        Profil ({auth.user.nama_pengguna})
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="block w-full text-left py-2 text-sm font-medium text-red-600 dark:text-red-400"
                                    >
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" className="block py-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                                        Masuk
                                    </Link>
                                    <Link href="/register" className="block py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
