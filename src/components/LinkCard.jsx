// src/components/LinkCard.jsx
import React from 'react';

const LinkCard = ({ link, onDelete, onEdit }) => {
    return (
        <div
            className="group glass-panel rounded-2xl p-4 flex items-center justify-between mb-4 hover:border-teal-300 transition-all duration-300 cursor-grab active:cursor-grabbing hover:shadow-xl hover:shadow-teal-100/50 hover:-translate-y-1"
            draggable="true"
        >
            {/* Chap tomon: Ikonka va Ma'lumotlar */}
            <div className="flex items-center gap-5">
                {/* Drag Handle Ikonkasi */}
                <div className="text-slate-300 group-hover:text-teal-500 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                    </svg>
                </div>

                {/* Link Ikonkasi */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100 flex items-center justify-center text-teal-600 font-bold text-xl shadow-sm">
                    {link.icon ? (
                        <img src={link.icon} alt={link.title} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                        <span className="text-2xl">
                            {/* Medical fallback icon or initial */}
                            {link.title.match(/instagram|telegram/i) ? '📱' : '🩺'}
                        </span>
                    )}
                </div>

                {/* Matnlar */}
                <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-teal-700 transition-colors">
                        {link.title}
                    </h3>
                    <a x-href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 font-medium hover:text-teal-600 transition-colors block max-w-[250px] truncate">
                        {link.url}
                    </a>
                </div>
            </div>

            {/* O'ng tomon: Statistika va Boshqaruv tugmalari */}
            <div className="flex items-center gap-4">
                {/* Clickchilar soni (Analytics) */}
                <div className="hidden sm:flex flex-col items-center px-4 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Tashriflar</span>
                    <div className="flex items-center text-slate-700 font-bold">
                        <svg className="w-3.5 h-3.5 mr-1 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {link.clicks || 0}
                    </div>
                </div>

                {/* Boshqaruv tugmalari */}
                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(link)}
                        className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                        title="Tahrirlash"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>

                    <button
                        onClick={() => onDelete(link.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="O'chirish"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LinkCard;
