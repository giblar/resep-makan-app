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

            <div className="py-8 px-4 sm:px-0">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-serif text-gray-900 mb-2">Koleksi Resep</h1>
                        <p className="text-gray-600 max-w-md">
                            Temukan inspirasi memasak dari berbagai resep pilihan komunitas kami.
                        </p>
                    </div>
                    <Link href="/resep/create">
                        <Button className="bg-terracotta hover:bg-terracotta/90 text-white px-8 rounded-full shadow-md">
                            + Bagikan Resep
                        </Button>
                    </Link>
                </div>

                {/* Filter Search */}
                <div className="bg-ivory p-6 rounded-[32px] mb-12 border border-orange-100/50 shadow-sm">
                    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari resep favoritmu..."
                                className="pl-10 pr-4 py-6 rounded-full border-orange-100 focus:ring-terracotta focus:border-terracotta bg-white"
                            />
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
                        </div>
                        <Button type="submit" className="bg-turmeric hover:bg-turmeric/90 text-white px-8 py-6 rounded-full font-bold">
                            Cari
                        </Button>
                        {filters.search && (
                            <Button
                                type="button"
                                variant="ghost"
                                className="text-gray-500 hover:text-terracotta"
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
                    <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-gray-100">
                        <div className="text-6xl mb-4">🥘</div>
                        <h3 className="text-xl font-serif text-gray-800 mb-2">Tidak ada resep ditemukan</h3>
                        <p className="text-gray-500 max-w-sm mx-auto">
                            Mungkin coba kata kunci lain atau bagikan resep versi Anda sendiri?
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {reseps.data.map((resep, idx) => (
                            <div
                                key={resep.id}
                                className="group bg-white rounded-[32px] overflow-hidden flex flex-col border border-gray-50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                                style={{ borderRadius: idx % 3 === 0 ? '32px 64px 32px 32px' : idx % 3 === 1 ? '32px 32px 64px 32px' : '64px 32px 32px 32px' }}
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={`/storage/${resep.foto_resep}`}
                                        alt={resep.judul_resep}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                    />
                                    {resep.kategori && (
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-white/90 backdrop-blur-sm text-terracotta px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
                                                {resep.kategori.nama_kategori}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="font-serif text-2xl text-gray-900 mb-3 group-hover:text-terracotta transition-colors">
                                        {resep.judul_resep}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                                        {resep.deskripsi}
                                    </p>
                                    
                                    <div className="mt-auto">
                                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-6 py-4 border-y border-gray-50">
                                            <span className="flex items-center gap-1">⏱ {resep.waktu_memasak}</span>
                                            <span className="flex items-center gap-1">🍽 {resep.jumlah_porsi} Porsi</span>
                                        </div>
                                        <Link href={show.url(resep.id)} className="block">
                                            <Button className="w-full bg-ivory text-terracotta hover:bg-terracotta hover:text-white border-none rounded-2xl py-6 font-bold transition-all duration-300">
                                                Lihat Detail
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {reseps.links.length > 3 && (
                    <div className="flex justify-center items-center gap-3 mt-16">
                        {reseps.links.map((link, key) => (
                            link.url ? (
                                <Link
                                    key={key}
                                    href={link.url}
                                    className={`w-12 h-12 flex items-center justify-center rounded-full text-sm font-bold transition-all ${
                                        link.active
                                            ? 'bg-terracotta text-white shadow-lg'
                                            : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-100'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label.replace('Previous', '←').replace('Next', '→') }}
                                />
                            ) : (
                                <span
                                    key={key}
                                    className="w-12 h-12 flex items-center justify-center rounded-full text-sm font-bold text-gray-300 bg-gray-50/50"
                                    dangerouslySetInnerHTML={{ __html: link.label.replace('Previous', '←').replace('Next', '→') }}
                                />
                            )
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
