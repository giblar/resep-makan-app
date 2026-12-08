import { Head, Link } from '@inertiajs/react';
import Layout from '@/components/layout';

interface Kategori {
    id: number;
    nama_kategori: string;
    deskripsi_kategori: string;
    resep_count?: number;
}

interface IndexProps {
    kategoris: Kategori[];
}

export default function Index({ kategoris }: IndexProps) {
    return (
        <Layout>
            <Head title="Kategori Resep - Aplikasi Resep Masakan" />

            <div className="py-6 px-4 sm:px-0">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Kategori Resep</h1>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                        Jelajahi resep berdasarkan kategori masakan
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {kategoris.map((kategori) => (
                        <Link
                            key={kategori.id}
                            href={`/kategori/${kategori.id}`}
                            className="lg-regular p-6 rounded-2xl transition duration-200 flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                    {kategori.nama_kategori}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                                    {kategori.deskripsi_kategori || 'Kumpulan resep dalam kategori ini.'}
                                </p>
                            </div>
                            {typeof kategori.resep_count === 'number' && (
                                <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-4">
                                    {kategori.resep_count} Resep
                                </p>
                            )}
                        </Link>
                    ))}
                </div>

                {kategoris.length === 0 && (
                    <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700">
                        <p className="text-gray-500 dark:text-gray-400">Belum ada kategori yang tersedia.</p>
                    </div>
                )}
            </div>
        </Layout>
    );
}
