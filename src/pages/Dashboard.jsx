// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import LinkCard from '../components/LinkCard';

const Dashboard = () => {
    // Medical Mock Data
    const [links, setLinks] = useState([
        { id: '1', title: 'Online Konsultatsiyaga Yozilish 📅', url: 'https://med-booking.uz/dr-aziz', clicks: 124, icon: null },
        { id: '2', title: 'Mening Telegram Kanalim: "Sog\'lom Hayot"', url: 'https://t.me/dr_shifokor', clicks: 890, icon: null },
        { id: '3', title: 'Klinika Manzili (Lokatsiya)', url: 'https://maps.google.com/?q=Tashkent', clicks: 450, icon: null },
    ]);

    const [newLinkTitle, setNewLinkTitle] = useState('');
    const [newLinkUrl, setNewLinkUrl] = useState('');

    // Yangi havola qo'shish funksiyasi
    const handleAddLink = (e) => {
        e.preventDefault();
        if (!newLinkTitle || !newLinkUrl) return;

        const newLink = {
            id: Date.now().toString(),
            title: newLinkTitle,
            url: newLinkUrl,
            clicks: 0,
            order: links.length,
        };

        setLinks([...links, newLink]);
        setNewLinkTitle('');
        setNewLinkUrl('');
    };

    const handleDeleteLink = (id) => {
        setLinks(links.filter(link => link.id !== id));
    };

    return (
        <div className="min-h-screen pb-20 px-4 sm:px-6 lg:px-8 pt-6">

            {/* Navbar / Top Bar */}
            <div className="max-w-4xl mx-auto flex justify-between items-center mb-10 bg-white/50 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/60 sticky top-4 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal-500/30">
                        H
                    </div>
                    <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                        DOC.HUB
                    </h1>
                </div>

                <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-all">
                        Chiqish
                    </button>
                    <button className="px-5 py-2 rounded-xl text-sm font-bold bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all">
                        Sahifamni Ko'rish
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto mt-16">
                {/* Header Hero qismi */}
                <div className="text-center mb-16 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-teal-200/40 rounded-full blur-3xl -z-10 mix-blend-multiply"></div>
                    <div className="absolute top-10 right-1/4 w-32 h-32 bg-blue-200/40 rounded-full blur-2xl -z-10 mix-blend-multiply"></div>

                    <div className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 font-semibold text-sm mb-4 border border-teal-100 shadow-sm">
                        👨‍⚕️ Professional Shifokorlar Uchun
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                        Bemorlaringiz Bilan <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-600">Yaqinroq Bo'ling</span>
                    </h1>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Barcha tibbiy xizmatlaringiz, ijtimoiy tarmoqlar va qabulga yozilish havolalarini bitta qulay sahifada jamlang.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                    {/* Yangi havola qo'shish formasi - Sticky */}
                    <div className="lg:col-span-1 sticky top-28">
                        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
                            <h2 className="text-lg font-bold mb-1 text-slate-800 flex items-center gap-2">
                                Yangi Xizmat
                            </h2>
                            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                                Platformaga yangi havola qo'shing.
                            </p>

                            <form onSubmit={handleAddLink} className="space-y-4 relative z-10">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Tugma Sarlavhasi</label>
                                    <input
                                        type="text"
                                        placeholder="Masalan: Qabulga Yozilish"
                                        className="w-full px-4 py-3 glass-input outline-none font-medium"
                                        value={newLinkTitle}
                                        onChange={(e) => setNewLinkTitle(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Manzil (URL)</label>
                                    <input
                                        type="url"
                                        placeholder="https://..."
                                        className="w-full px-4 py-3 glass-input outline-none font-medium"
                                        value={newLinkUrl}
                                        onChange={(e) => setNewLinkUrl(e.target.value)}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-3.5 px-4 rounded-xl btn-primary mt-2 flex justify-center items-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    Qo'shish
                                </button>
                            </form>
                        </div>

                        {/* Maslahat kartasi */}
                        <div className="mt-6 bg-blue-50/50 border border-blue-100 p-5 rounded-2xl">
                            <h4 className="text-sm font-bold text-blue-800 mb-2">💡 Foydali Maslahat</h4>
                            <p className="text-xs text-blue-600/80 leading-relaxed">
                                Telegram kanal yoki tibbiy maqolalaringizga havola berish orqali bemorlarning ishonchini oshirishingiz mumkin.
                            </p>
                        </div>
                    </div>

                    {/* Havolalar Ro'yxati */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                Faol Xizmatlar
                            </h2>
                            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-100">
                                {links.length} ta aktiv
                            </span>
                        </div>

                        {links.length === 0 ? (
                            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                <div className="text-6xl mb-4 opacity-50">🩺</div>
                                <h3 className="text-lg font-bold text-slate-800 mb-2">Hozircha xizmatlar yo'q</h3>
                                <p className="text-slate-400 max-w-xs mx-auto text-sm">
                                    Chap tomondagi forma orqali birinchi havolangizni qo'shing.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {links.map((link) => (
                                    <LinkCard
                                        key={link.id}
                                        link={link}
                                        onDelete={handleDeleteLink}
                                        onEdit={() => console.log("Edit bosildi:", link.id)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
