import { Head, Link, router } from '@inertiajs/react';
import Layout from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormEvent, useState } from 'react';
import { index, show } from '@/routes/resep/index';

interface Resep {
    id: number;
    judul_resep: string;
    deskripsi: string;
    waktu_memasak: string;
    jumlah_porsi: number;
    foto_resep: string;
    pengguna?: {
        name: string;
    };
    kategori?: {
        nama_kategori: string;
    };
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface IndexProps {
    reseps: {
        data: Resep[];
        links: PaginationLink[];
    };
    filters: {
        search?: string;
    };
}

export default function Index({ reseps, filters }: IndexProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get(index.url({ query: { search } }), {}, { preserveState: true });
    };

    return (
        <Layout>
            <Head title="Daftar Resep - Aplikasi Resep Masakan" />

            <div className="py-6 px-4 sm:px-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Daftar Resep Masakan</h1>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                            Cari dan temukan inspirasi memasak setiap hari
                        </p>
                    </div>
                    <Link href="/resep/create">
                        <Button className="w-full sm:w-auto">
                            + Tambah Resep
                        </Button>
                    </Link>
                </div>

                {/* Filter Search */}
                <div className="lg-regular p-4 rounded-2xl mb-8">
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <Input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari resep berdasarkan judul..."
                            className="max-w-md"
                        />
                        <Button type="submit" variant="secondary">
                            Cari
                        </Button>
                        {filters.search && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setSearch('');
                                    router.get(index.url());
                                }}
                            >
                                Reset
                            </Button>
                        )}
                    </form>
                </div>

                {/* Daftar Resep Grid */}
                {reseps.data.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">Tidak ada resep ditemukan</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                            Coba sesuaikan kata kunci pencarian Anda.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {reseps.data.map((resep) => (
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
                                        {resep.kategori && (
                                            <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2.5 py-0.5 rounded-full font-medium inline-block mb-2">
                                                {resep.kategori.nama_kategori}
                                            </span>
                                        )}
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
                                    <Link href={show.url(resep.id)}>
                                        <Button variant="outline" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50">
                                            Lihat Detail
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {reseps.links.length > 3 && (
                    <div className="flex justify-center items-center gap-1 mt-10">
                        {reseps.links.map((link, key) => (
                            link.url ? (
                                <Link
                                    key={key}
                                    href={link.url}
                                    className={`px-3.5 py-2 rounded-md text-sm font-medium transition ${
                                        link.active
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    key={key}
                                    className="px-3.5 py-2 rounded-md text-sm font-medium text-gray-400 border border-gray-100 dark:border-gray-800"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            )
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
