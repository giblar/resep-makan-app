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
                    <Link href="/resep" className="text-blue-600 dark:text-blue-400 font-medium hover:underline inline-flex items-center gap-1">
                        &larr; Kembali ke Daftar Resep
                    </Link>
                </div>

                {/* Main Recipe Card */}
                <div className="lg-regular rounded-3xl overflow-hidden mb-8">
                    <div className="h-64 sm:h-96 w-full overflow-hidden bg-gray-200">
                        <img
                            src={`/storage/${resep.foto_resep}`}
                            alt={resep.judul_resep}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                            <div>
                                {resep.kategori && (
                                    <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-3 py-1 rounded-full font-semibold inline-block mb-3">
                                        {resep.kategori.nama_kategori}
                                    </span>
                                )}
                                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
                                    {resep.judul_resep}
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Dibuat oleh: <span className="font-semibold text-gray-900 dark:text-gray-200">{resep.pengguna?.name || 'Anonim'}</span>
                                </p>
                            </div>

                            {auth?.user?.id === resep.pengguna_id && (
                                <div className="flex gap-2">
                                    <Link href={`/resep/${resep.id}/edit`}>
                                        <Button variant="secondary" size="sm">
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-red-600 border-red-200 hover:bg-red-50"
                                        onClick={handleDelete}
                                    >
                                        Hapus
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Meta info */}
                        <div className="flex flex-wrap gap-6 py-4 px-5 bg-gray-50 dark:bg-gray-900/50 rounded-xl mb-8 border border-gray-100 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">⏱</span>
                                <div>
                                    <span className="block text-xs text-gray-500">Waktu Memasak</span>
                                    <span className="font-bold">{resep.waktu_memasak}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg">🍽</span>
                                <div>
                                    <span className="block text-xs text-gray-500">Porsi</span>
                                    <span className="font-bold">{resep.jumlah_porsi} Orang</span>
                                </div>
                            </div>
                        </div>

                        {/* Deskripsi */}
                        <div className="mb-8">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Tentang Resep Ini</h2>
                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                                {resep.deskripsi}
                            </p>
                        </div>

                        {/* Bahan & Langkah */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Bahan-bahan</h2>
                                <ul className="space-y-2.5">
                                    {resep.bahan.map((bahan) => (
                                        <li
                                            key={bahan.id}
                                            className="flex justify-between items-center bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700 text-sm"
                                        >
                                            <span className="font-medium text-gray-800 dark:text-gray-200">{bahan.nama_bahan}</span>
                                            <span className="font-semibold text-blue-600 dark:text-blue-400">{bahan.pivot.takaran_bahan}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Langkah-langkah</h2>
                                <ol className="space-y-4">
                                    {resep.langkah_resep.map((langkah) => (
                                        <li key={langkah.id} className="flex gap-4">
                                            <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold shadow-sm">
                                                {langkah.nomor_langkah}
                                            </span>
                                            <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mt-0.5">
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
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                        Komentar & Ulasan ({resep.komentar.length})
                    </h2>

                    {auth?.user ? (
                        <form onSubmit={submitKomentar} className="mb-8">
                            <textarea
                                value={data.komentar}
                                onChange={(e) => setData('komentar', e.target.value)}
                                placeholder="Bagikan pendapat atau pertanyaan Anda mengenai resep ini..."
                                className="block w-full rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none mb-3"
                                rows={3}
                                required
                            />
                            {errors.komentar && <div className="text-red-500 text-xs mb-2">{errors.komentar}</div>}
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Mengirim...' : 'Kirim Komentar'}
                            </Button>
                        </form>
                    ) : (
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl mb-8 text-sm text-gray-700 dark:text-gray-300">
                            Silakan{' '}
                            <Link href="/login" className="text-blue-600 dark:text-blue-400 font-semibold underline">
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
