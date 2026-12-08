import { Head, Link, useForm } from '@inertiajs/react';
import Layout from '@/components/layout';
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
    deskripsi_langkah: string;
}

interface Kategori {
    id: number;
    nama_kategori: string;
    deskripsi_kategori: string;
}

interface EditProps {
    resep: {
        id: number;
        judul_resep: string;
        deskripsi: string;
        waktu_memasak: string;
        jumlah_porsi: number;
        bahan: Bahan[];
        langkah_resep: Langkah[];
        kategori: Kategori[];
    };
}

export default function Edit({ resep }: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        judul_resep: resep.judul_resep,
        deskripsi: resep.deskripsi,
        waktu_memasak: resep.waktu_memasak,
        jumlah_porsi: resep.jumlah_porsi,
        foto_resep: null as File | null,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('judul_resep', data.judul_resep);
        formData.append('deskripsi', data.deskripsi);
        formData.append('waktu_memasak', data.waktu_memasak);
        formData.append('jumlah_porsi', data.jumlah_porsi.toString());
        if (data.foto_resep) {
            formData.append('foto_resep', data.foto_resep);
        }

        put(`/resep/${resep.id}`, {
            data: formData as any,
        });
    };

    return (
        <Layout>
            <Head title={`Edit ${resep.judul_resep} - Aplikasi Resep Masakan`} />
            <div className="max-w-3xl mx-auto py-8">
                <div className="lg-thick p-6 sm:p-8 rounded-3xl">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Edit Resep</h1>
                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Judul Resep</label>
                            <input
                                type="text"
                                value={data.judul_resep}
                                onChange={e => setData('judul_resep', e.target.value)}
                                className="mt-1 block w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-900 px-3 py-2.5"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Deskripsi</label>
                            <textarea
                                value={data.deskripsi}
                                onChange={e => setData('deskripsi', e.target.value)}
                                className="mt-1 block w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-900 px-3 py-2.5"
                                rows={4}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Waktu Memasak</label>
                                <input
                                    type="text"
                                    value={data.waktu_memasak}
                                    onChange={e => setData('waktu_memasak', e.target.value)}
                                    className="mt-1 block w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-900 px-3 py-2.5"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Porsi</label>
                                <input
                                    type="number"
                                    value={data.jumlah_porsi}
                                    onChange={e => setData('jumlah_porsi', parseInt(e.target.value))}
                                    className="mt-1 block w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-900 px-3 py-2.5"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Ganti Foto (Opsional)</label>
                            <input
                                type="file"
                                onChange={e => setData('foto_resep', e.target.files ? e.target.files[0] : null)}
                                className="mt-1 block w-full"
                                accept="image/*"
                            />
                        </div>
                        <div className="flex justify-end gap-4">
                            <Link href={`/resep/${resep.id}`} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg">Batal</Link>
                            <button type="submit" disabled={processing} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Simpan Perubahan</button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
