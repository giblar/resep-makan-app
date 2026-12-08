import { Head, Link } from '@inertiajs/react';
import Layout from '@/components/layout';

interface Resep {
    id: number;
    judul_resep: string;
    deskripsi: string;
    waktu_memasak: string;
    jumlah_porsi: number;
    foto_resep: string;
    pengguna?: {
        nama_pengguna: string;
    };
    kategori?: {
        id: number;
        nama_kategori: string;
    }[];
}

interface WelcomeProps {
    resepTerbaru: Resep[];
}

export default function Welcome({ resepTerbaru }: WelcomeProps) {
    return (
        <Layout>
            <Head title="Beranda - Aplikasi Resep Masakan" />
            
            <div className="py-6 px-4 sm:px-0">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-650 rounded-2xl p-8 mb-10 text-white shadow-lg bg-blue-600">
                    <h1 className="text-3xl font-extrabold mb-3">Temukan Resep Masakan Favoritmu Hari Ini!</h1>
                    <p className="text-blue-100 mb-6 max-w-xl">
                        Jelajahi berbagai resep lezat, mudah, dan praktis dari komunitas kami. Bagikan juga resep masakan andalanmu sendiri.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            href="/resep"
                            className="bg-white text-blue-600 px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-50 transition shadow"
                        >
                            Jelajahi Resep
                        </Link>
                        <Link
                            href="/resep/create"
                            className="bg-blue-700 text-white border border-blue-400 px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition"
                        >
                            Tambah Resep
                        </Link>
                    </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Resep Terbaru</h2>
                    <Link href="/resep" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                        Lihat Semua &rarr;
                    </Link>
                </div>

                {resepTerbaru.length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700">
                        <p className="text-gray-500 dark:text-gray-400">Belum ada resep yang dibagikan.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resepTerbaru.map((resep) => (
                            <div key={resep.id} className="lg-regular rounded-2xl overflow-hidden flex flex-col">
                                <div className="h-48 overflow-hidden bg-gray-200">
                                    <img
                                        src={`/storage/${resep.foto_resep}`}
                                        alt={resep.judul_resep}
                                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                                    />
                                </div>
                                <div className="p-5 flex-1 flex flex-col justify-between">
                                    <div>
                                        {resep.kategori && resep.kategori.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mb-2">
                                                {resep.kategori.map((kat) => (
                                                    <span
                                                        key={kat.id}
                                                        className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2.5 py-1 rounded-full font-medium inline-block"
                                                    >
                                                        {kat.nama_kategori}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-1">
                                            {resep.judul_resep}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-4">
                                            {resep.deskripsi}
                                        </p>
                                    </div>
                                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                                        <span>Oleh: {resep.pengguna?.nama_pengguna || 'Anonim'}</span>
                                        <Link
                                            href={`/resep/${resep.id}`}
                                            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                                        >
                                            Lihat Resep &rarr;
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
