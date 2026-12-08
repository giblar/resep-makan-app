import { Form, Link, useForm } from '@inertiajs/react'

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        judul_resep: '',
        deskripsi: '',
        waktu_memasak: '',
        jumlah_porsi: 1,
        foto_resep: null as File | null,
        kategori: '',
        deskripsi_kategori: '',
        bahan: [{ nama_bahan: '', takaran_bahan: '' }],
        langkah: [{ deskripsi_langkah: '' }],
    })

    const addBahan = () => {
        setData('bahan', [...data.bahan, { nama_bahan: '', takaran_bahan: '' }])
    }

    const removeBahan = (index: number) => {
        setData('bahan', data.bahan.filter((_, i) => i !== index))
    }

    const addLangkah = () => {
        setData('langkah', [...data.langkah, { deskripsi_langkah: '' }])
    }

    const removeLangkah = (index: number) => {
        setData('langkah', data.langkah.filter((_, i) => i !== index))
    }

    const submit = (e: React.FormEvent) => {
        e.preventDefault()
        post('/resep')
    }

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg-thick rounded-3xl p-6 sm:p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Tambah Resep Baru</h1>

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Judul Resep</label>
                            <input
                                type="text"
                                value={data.judul_resep}
                                onChange={e => setData('judul_resep', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                required
                            />
                            {errors.judul_resep && <div className="text-red-500 text-xs mt-1">{errors.judul_resep}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
                            <textarea
                                value={data.deskripsi}
                                onChange={e => setData('deskripsi', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                rows={3}
                                required
                            />
                            {errors.deskripsi && <div className="text-red-500 text-xs mt-1">{errors.deskripsi}</div>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Waktu Memasak (contoh: 30 Menit)</label>
                                <input
                                    type="text"
                                    value={data.waktu_memasak}
                                    onChange={e => setData('waktu_memasak', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    required
                                />
                                {errors.waktu_memasak && <div className="text-red-500 text-xs mt-1">{errors.waktu_memasak}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Jumlah Porsi</label>
                                <input
                                    type="number"
                                    value={data.jumlah_porsi}
                                    onChange={e => setData('jumlah_porsi', parseInt(e.target.value))}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    min={1}
                                    required
                                />
                                {errors.jumlah_porsi && <div className="text-red-500 text-xs mt-1">{errors.jumlah_porsi}</div>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Foto Resep</label>
                            <input
                                type="file"
                                onChange={e => setData('foto_resep', e.target.files ? e.target.files[0] : null)}
                                className="mt-1 block w-full"
                                accept="image/*"
                                required
                            />
                            {errors.foto_resep && <div className="text-red-500 text-xs mt-1">{errors.foto_resep}</div>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Kategori</label>
                                <input
                                    type="text"
                                    value={data.kategori}
                                    onChange={e => setData('kategori', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Deskripsi Kategori</label>
                                <input
                                    type="text"
                                    value={data.deskripsi_kategori}
                                    onChange={e => setData('deskripsi_kategori', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">Bahan-bahan</label>
                                <button type="button" onClick={addBahan} className="text-sm text-indigo-600 hover:text-indigo-900">+ Tambah Bahan</button>
                            </div>
                            {data.bahan.map((item, index) => (
                                <div key={index} className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        placeholder="Nama Bahan (misal: Bawang Merah)"
                                        value={item.nama_bahan}
                                        onChange={e => {
                                            const newBahan = [...data.bahan]
                                            newBahan[index].nama_bahan = e.target.value
                                            setData('bahan', newBahan)
                                        }}
                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        required
                                    />
                                    <input
                                        type="text"
                                        placeholder="Takaran (misal: 2 siung)"
                                        value={item.takaran_bahan}
                                        onChange={e => {
                                            const newBahan = [...data.bahan]
                                            newBahan[index].takaran_bahan = e.target.value
                                            setData('bahan', newBahan)
                                        }}
                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        required
                                    />
                                    {data.bahan.length > 1 && (
                                        <button type="button" onClick={() => removeBahan(index)} className="text-red-600 px-2">Hapus</button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-gray-700">Langkah-langkah Memasak</label>
                                <button type="button" onClick={addLangkah} className="text-sm text-indigo-600 hover:text-indigo-900">+ Tambah Langkah</button>
                            </div>
                            {data.langkah.map((item, index) => (
                                <div key={index} className="flex gap-2 mb-2">
                                    <textarea
                                        placeholder={`Langkah ${index + 1}`}
                                        value={item.deskripsi_langkah}
                                        onChange={e => {
                                            const newLangkah = [...data.langkah]
                                            newLangkah[index].deskripsi_langkah = e.target.value
                                            setData('langkah', newLangkah)
                                        }}
                                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        rows={2}
                                        required
                                    />
                                    {data.langkah.length > 1 && (
                                        <button type="button" onClick={() => removeLangkah(index)} className="text-red-600 px-2">Hapus</button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-4">
                            <Link href="/resep" className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">Batal</Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow hover:bg-indigo-700 disabled:opacity-50"
                            >
                                Simpan Resep
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
