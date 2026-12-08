import { Head, Link, useForm, usePage } from '@inertiajs/react';
import Layout from '@/components/layout';
import { FormEvent } from 'react';

interface AuthUser {
    id: number;
    nama_pengguna: string;
    username: string;
    email: string;
}

export default function EditProfile() {
    const { auth } = usePage().props as { auth: { user: AuthUser } };
    const { data, setData, patch, processing, errors, recentlySuccessful } = useForm({
        nama_pengguna: auth.user.nama_pengguna,
        email: auth.user.email,
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        patch('/profile');
    };

    return (
        <Layout>
            <Head title="Profil Pengguna - Aplikasi Resep Masakan" />
            <div className="max-w-2xl mx-auto py-8">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Pengaturan Profil</h1>

                    {recentlySuccessful && (
                        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-xl text-sm">
                            Profil berhasil diperbarui!
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nama Lengkap</label>
                            <input
                                type="text"
                                value={data.nama_pengguna}
                                onChange={e => setData('nama_pengguna', e.target.value)}
                                className="block w-full rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white px-3 py-2.5 text-sm"
                                required
                            />
                            {errors.nama_pengguna && <div className="text-red-500 text-xs mt-1">{errors.nama_pengguna}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                className="block w-full rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white px-3 py-2.5 text-sm"
                                required
                            />
                            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                        </div>

                        <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Ubah Password (Opsional)</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password Baru</label>
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        className="block w-full rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white px-3 py-2.5 text-sm"
                                    />
                                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
