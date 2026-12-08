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
        <div className="min-h-screen bg-cream text-gray-800 font-sans">
            <nav className="bg-ivory/80 backdrop-blur-md sticky top-0 z-30 border-b border-orange-100/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        <div className="flex items-center gap-10">
                            <Link
                                href="/"
                                className="flex-shrink-0 flex items-center font-serif font-bold text-2xl text-terracotta tracking-tight"
                            >
                                🍳 DapurRasa
                            </Link>
                            <div className="hidden md:flex items-center gap-8">
                                <Link
                                    href="/"
                                    className="text-sm font-medium text-gray-700 hover:text-terracotta transition"
                                >
                                    Beranda
                                </Link>
                                <Link
                                    href="/resep"
                                    className="text-sm font-medium text-gray-700 hover:text-terracotta transition"
                                >
                                    Resep
                                </Link>
                                <Link
                                    href="/kategori"
                                    className="text-sm font-medium text-gray-700 hover:text-terracotta transition"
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
                                        className="text-sm font-semibold bg-terracotta text-white px-5 py-2.5 rounded-full hover:bg-terracotta/90 transition shadow-sm"
                                    >
                                        + Tambah Resep
                                    </Link>
                                    <Link
                                        href="/profile"
                                        className="text-sm font-medium text-gray-700 hover:text-terracotta px-3 py-2"
                                    >
                                        {auth.user.nama_pengguna}
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="text-sm font-medium text-red-700 hover:text-red-800"
                                    >
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="text-sm font-medium text-gray-700 hover:text-terracotta px-3 py-2"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="text-sm font-semibold bg-terracotta text-white px-6 py-2.5 rounded-full hover:bg-terracotta/90 transition shadow-sm"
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
                                className="inline-flex items-center justify-center p-2 rounded-xl text-gray-700 hover:bg-orange-100/50 transition"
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
                    <div className="md:hidden bg-ivory px-6 py-6 space-y-3 border-b border-orange-100 shadow-xl rounded-b-[24px]">
                        <Link href="/" className="block py-2 text-base font-medium text-gray-800">
                            Beranda
                        </Link>
                        <Link href="/resep" className="block py-2 text-base font-medium text-gray-800">
                            Resep
                        </Link>
                        <Link href="/kategori" className="block py-2 text-base font-medium text-gray-800">
                            Kategori
                        </Link>
                        <div className="pt-4 border-t border-orange-100 space-y-3">
                            {auth?.user ? (
                                <>
                                    <Link href="/resep/create" className="block py-2 text-base font-semibold text-terracotta">
                                        + Tambah Resep
                                    </Link>
                                    <Link href="/profile" className="block py-2 text-base font-medium text-gray-800">
                                        Profil ({auth.user.nama_pengguna})
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="block w-full text-left py-2 text-base font-medium text-red-600"
                                    >
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" className="block py-2 text-base font-medium text-gray-800">
                                        Masuk
                                    </Link>
                                    <Link href="/register" className="block text-center py-3 bg-terracotta text-white rounded-full font-semibold">
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
