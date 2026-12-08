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

            <div className="py-8 px-4 sm:px-0">
                <div className="mb-12">
                    <h1 className="text-4xl font-serif text-gray-900 mb-2">Kategori Resep</h1>
                    <p className="text-gray-600 max-w-md">
                        Jelajahi resep berdasarkan kategori masakan favorit Anda
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {kategoris.map((kategori, idx) => (
                        <Link
                            key={kategori.id}
                            href={`/kategori/${kategori.id}`}
                            className="group bg-white p-8 rounded-[32px] transition-all duration-300 flex flex-col justify-between border border-gray-100 hover:shadow-xl hover:-translate-y-1"
                            style={{ borderRadius: idx % 2 === 0 ? '32px 48px 32px 32px' : '48px 32px 32px 32px' }}
                        >
                            <div>
                                <h3 className="text-2xl font-serif text-gray-900 mb-3 group-hover:text-terracotta transition-colors">
                                    {kategori.nama_kategori}
                                </h3>
                                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                                    {kategori.deskripsi_kategori || 'Kumpulan resep lezat dalam kategori ini.'}
                                </p>
                            </div>
                            {typeof kategori.resep_count === 'number' && (
                                <p className="text-xs font-bold text-terracotta mt-6 inline-block bg-cream px-3 py-1 rounded-full w-fit">
                                    {kategori.resep_count} Resep Tersedia
                                </p>
                            )}
                        </Link>
                    ))}
                </div>

                {kategoris.length === 0 && (
                    <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-gray-100">
                        <p className="text-gray-500">Belum ada kategori yang tersedia.</p>
                    </div>
                )}
            </div>
        </Layout>
    );
}
