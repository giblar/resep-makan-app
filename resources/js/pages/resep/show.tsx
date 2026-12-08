import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import Layout from '@/components/layout';
import { Button } from '@/components/ui/button';
import { FormEvent } from 'react';

interface Bahan {
    id: number;
    nama_bahan: string;
    pivot: {
        takaran_bahan: string;
    };
}

interface Langkah {
    id: number;
    nomor_langkah: string;
    deskripsi_langkah: string;
}

interface Komentar {
    id: number;
    komentar: string;
    created_at: string;
    pengguna?: {
        name: string;
    };
}

interface Resep {
    id: number;
    judul_resep: string;
    deskripsi: string;
    waktu_memasak: string;
    jumlah_porsi: number;
    foto_resep: string;
    pengguna_id: number;
    pengguna?: {
        name: string;
    };
    kategori?: {
        nama_kategori: string;
    };
    bahan: Bahan[];
    langkah_resep: Langkah[];
    komentar: Komentar[];
}

interface ShowProps {
    resep: Resep;
}

export default function Show({ resep }: ShowProps) {
    const { auth } = usePage().props as any;
    const { data, setData, post, processing, reset, errors } = useForm({
        komentar: '',
    });

    const submitKomentar = (e: FormEvent) => {
        e.preventDefault();
        post(`/resep/${resep.id}/komentar`, {
            onSuccess: () => reset('komentar'),
        });
    };

    const handleDelete = () => {
        if (confirm('Apakah Anda yakin ingin menghapus resep ini?')) {
            router.delete(`/resep/${resep.id}`);
        }
    };

    return (
        <Layout>
            <Head title={`${resep.judul_resep} - Aplikasi Resep Masakan`} />

            <div className="py-6 px-4 sm:px-0 max-w-4xl mx-auto">
                <div className="mb-6">
                    <Link href="/resep" className="text-terracotta font-medium hover:underline inline-flex items-center gap-1">
                        &larr; Kembali ke Daftar Resep
                    </Link>
                </div>

                {/* Main Recipe Card */}
                <div className="bg-white rounded-[32px] overflow-hidden mb-8 shadow-sm border border-gray-100">
                    <div className="h-96 w-full overflow-hidden bg-gray-200">
                        <img
                            src={`/storage/${resep.foto_resep}`}
                            alt={resep.judul_resep}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="p-8 sm:p-12">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
                            <div>
                                {resep.kategori && (
                                    <span className="text-xs bg-olive/10 text-olive px-4 py-1.5 rounded-full font-bold inline-block mb-4">
                                        {resep.kategori.nama_kategori}
                                    </span>
                                )}
                                <h1 className="text-4xl font-serif text-gray-900 mb-3">
                                    {resep.judul_resep}
                                </h1>
                                <p className="text-sm text-gray-500">
                                    Dibuat oleh: <span className="font-semibold text-gray-900">{resep.pengguna?.name || 'Anonim'}</span>
                                </p>
                            </div>

                            {auth?.user?.id === resep.pengguna_id && (
                                <div className="flex gap-2">
                                    <Link href={`/resep/${resep.id}/edit`}>
                                        <Button variant="secondary" size="md">
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="md"
                                        className="text-red-600 hover:bg-red-50 border-none"
                                        onClick={handleDelete}
                                    >
                                        Hapus
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Meta info */}
                        <div className="flex flex-wrap gap-6 py-6 px-8 bg-cream rounded-3xl mb-10 border border-orange-100/50 text-sm">
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">⏱</span>
                                <div>
                                    <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider">Waktu</span>
                                    <span className="font-bold text-gray-900">{resep.waktu_memasak}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">🍽</span>
                                <div>
                                    <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider">Porsi</span>
                                    <span className="font-bold text-gray-900">{resep.jumlah_porsi} Orang</span>
                                </div>
                            </div>
                        </div>

                        {/* Deskripsi */}
                        <div className="mb-10">
                            <h2 className="text-2xl font-serif text-gray-900 mb-4">Tentang Resep Ini</h2>
                            <p className="text-gray-600 leading-relaxed">
                                {resep.deskripsi}
                            </p>
                        </div>

                        {/* Bahan & Langkah */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10 border-t border-gray-100">
                            <div>
                                <h2 className="text-2xl font-serif text-gray-900 mb-6">Bahan-bahan</h2>
                                <ul className="space-y-3">
                                    {resep.bahan.map((bahan) => (
                                        <li
                                            key={bahan.id}
                                            className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl text-sm"
                                        >
                                            <span className="font-medium text-gray-800">{bahan.nama_bahan}</span>
                                            <span className="font-bold text-terracotta">{bahan.pivot.takaran_bahan}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-2xl font-serif text-gray-900 mb-6">Langkah-langkah</h2>
                                <ol className="space-y-6">
                                    {resep.langkah_resep.map((langkah) => (
                                        <li key={langkah.id} className="flex gap-4">
                                            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-terracotta text-white text-xs font-bold shadow-sm">
                                                {langkah.nomor_langkah}
                                            </span>
                                            <p className="text-gray-600 text-sm leading-relaxed mt-1">
                                                {langkah.deskripsi_langkah}
                                            </p>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Komentar Section */}
                <div className="bg-white rounded-[32px] shadow-sm p-8 sm:p-12 border border-gray-100">
                    <h2 className="text-2xl font-serif text-gray-900 mb-8">
                        Komentar ({resep.komentar.length})
                    </h2>

                    {auth?.user ? (
                        <form onSubmit={submitKomentar} className="mb-10">
                            <textarea
                                value={data.komentar}
                                onChange={(e) => setData('komentar', e.target.value)}
                                placeholder="Bagikan pendapat atau pertanyaan Anda mengenai resep ini..."
                                className="block w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm focus:ring-2 focus:ring-terracotta/20 focus:border-terracotta outline-none mb-4"
                                rows={3}
                                required
                            />
                            {errors.komentar && <div className="text-red-500 text-xs mb-2">{errors.komentar}</div>}
                            <Button type="submit" disabled={processing} className="rounded-full px-8 py-6">
                                {processing ? 'Mengirim...' : 'Kirim Komentar'}
                            </Button>
                        </form>
                    ) : (
                        <div className="bg-cream p-6 rounded-2xl mb-10 text-sm text-gray-700">
                            Silakan{' '}
                            <Link href="/login" className="text-terracotta font-semibold underline">
                                masuk
                            </Link>{' '}
                            untuk menulis komentar.
                        </div>
                    )}

                    {resep.komentar.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-6">
                            Belum ada komentar. Jadilah yang pertama berkomentar!
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {resep.komentar.map((komentar) => (
                                <div
                                    key={komentar.id}
                                    className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"
                                >
                                    <div className="flex justify-between items-center mb-1.5">
                                        <span className="font-semibold text-sm text-gray-900 dark:text-white">
                                            {komentar.pengguna?.name || 'Anonim'}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {new Date(komentar.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                            })}
                                        </span>
                                    </div>
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">{komentar.komentar}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
