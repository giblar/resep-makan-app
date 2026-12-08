import { Head, Link } from '@inertiajs/react';
import Layout from '@/components/layout';
import { Button } from '@/components/ui/button';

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
}

interface Kategori {
    id: number;
    nama_kategori: string;
    deskripsi_kategori: string;
}

interface ShowProps {
    kategori: Kategori;
    reseps: Resep[];
}

export default function Show({ kategori, reseps }: ShowProps) {
    return (
        <Layout>
            <Head title={`Kategori ${kategori.nama_kategori} - Aplikasi Resep Masakan`} />

            <div className="py-6 px-4 sm:px-0">
                <div className="mb-8">
                    <Link href="/kategori" className="text-terracotta hover:text-terracotta/80 text-sm font-medium mb-2 inline-block">
                        &larr; Kembali ke Daftar Kategori
                    </Link>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{kategori.nama_kategori}</h1>
                    {kategori.deskripsi_kategori && (
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            {kategori.deskripsi_kategori}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {reseps.map((resep) => (
                        <div
                            key={resep.id}
                            className="lg-regular rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-200"
                        >
                            <div>
                                <div className="h-48 overflow-hidden bg-gray-200">
                                    <img
                                        src={`/storage/${resep.foto_resep}`}
                                        alt={resep.judul_resep}
                                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1 line-clamp-1">
                                        {resep.judul_resep}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-4">
                                        {resep.deskripsi}
                                    </p>
                                </div>
                            </div>

                            <div className="p-4 pt-0">
                                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mb-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                                    <span>⏱ {resep.waktu_memasak}</span>
                                    <span>🍽 {resep.jumlah_porsi} Porsi</span>
                                </div>
                                <Link href={`/resep/${resep.id}`}>
                                    <Button variant="outline" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50">
                                        Lihat Detail
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {reseps.length === 0 && (
                    <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700">
                        <p className="text-gray-500 dark:text-gray-400">Belum ada resep dalam kategori ini.</p>
                    </div>
                )}
            </div>
        </Layout>
    );
}
