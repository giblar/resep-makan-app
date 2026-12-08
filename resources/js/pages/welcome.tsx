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
                <div className="bg-cream rounded-[32px] p-8 md:p-12 mb-12 shadow-sm border border-orange-100/50 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                    <div className="flex-1 relative z-10">
                        <h1 className="text-4xl md:text-5xl font-serif text-terracotta mb-4 leading-tight">
                            Temukan Resep Masakan Favoritmu
                        </h1>
                        <p className="text-gray-700 mb-8 max-w-lg text-lg">
                            Jelajahi resep lezat dan praktis dari komunitas kami. Sentuhan rumahan untuk dapur Anda.
                        </p>
                        <div className="flex gap-4">
                            <Link
                                href="/resep"
                                className="bg-terracotta text-white px-8 py-3 rounded-full font-semibold hover:bg-terracotta/90 transition shadow-md hover:shadow-lg"
                            >
                                Jelajahi Resep
                            </Link>
                        </div>
                    </div>
                    <div className="w-full md:w-2/5 aspect-square rounded-[40px] bg-white overflow-hidden shadow-xl rotate-3">
                         <img src="/images/hero-food.jpg" className="w-full h-full object-cover" alt="Hero" />
                    </div>
                </div>

                <div className="flex justify-between items-end mb-8">
                    <h2 className="text-3xl font-serif text-gray-900">Resep Terbaru</h2>
                    <Link href="/resep" className="text-terracotta font-semibold hover:underline">
                        Lihat Semua
                    </Link>
                </div>

                {resepTerbaru.length === 0 ? (
                    <div className="text-center py-12 bg-ivory rounded-3xl border-2 border-dashed border-gray-200">
                        <p className="text-gray-500">Belum ada resep yang dibagikan.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {resepTerbaru.map((resep, index) => (
                            <div 
                                key={resep.id} 
                                className="group bg-white p-4 rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:rotate-1 flex flex-col border border-gray-100"
                                style={{ borderRadius: index % 2 === 0 ? '24px 48px 24px 48px' : '48px 24px 48px 24px' }}
                            >
                                <div className="h-60 overflow-hidden rounded-[20px] mb-4 bg-gray-100">
                                    <img
                                        src={`/storage/${resep.foto_resep}`}
                                        alt={resep.judul_resep}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                    />
                                </div>
                                <div className="px-2 flex-1 flex flex-col">
                                    {resep.kategori && resep.kategori.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {resep.kategori.map((kat) => (
                                                <span
                                                    key={kat.id}
                                                    className="text-xs bg-olive/10 text-olive px-3 py-1 rounded-full font-medium"
                                                >
                                                    {kat.nama_kategori}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    <h3 className="font-serif text-xl text-gray-900 mb-2">
                                        {resep.judul_resep}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {resep.deskripsi}
                                    </p>
                                </div>
                                <div className="px-2 pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-xs text-gray-400">Oleh: {resep.pengguna?.nama_pengguna || 'Anonim'}</span>
                                    <Link
                                        href={`/resep/${resep.id}`}
                                        className="text-terracotta font-semibold text-sm hover:underline"
                                    >
                                        Baca &rarr;
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
