'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { siGithub, siSteam, siTiktok, siYoutube } from 'simple-icons';
import { track } from '@vercel/analytics';
import { useLanguage } from '@/context/LanguageContext';

const networks = [
    { id: 'tiktok', name: 'TikTok', icon: siTiktok, href: 'https://www.tiktok.com/@stzlabs', color: '[--brand:#fe2c55]' },
    { id: 'youtube', name: 'YouTube', icon: siYoutube, href: 'https://www.youtube.com/@STZLabs', color: '[--brand:#ff3030]' },
    { id: 'steam', name: 'Steam Workshop', icon: siSteam, href: 'https://steamcommunity.com/workshop/filedetails/?id=3864352632', color: '[--brand:#299ee9]' },
    { id: 'github', name: 'GitHub', icon: siGithub, href: 'https://github.com/starzynhobr', color: '[--brand:#9973ed]' },
];

const layouts = {
    home: 'grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5',
    footer: 'flex flex-wrap gap-1',
    wallpaper: 'flex flex-wrap gap-2',
};
const variants = {
    home: 'flex-col items-start gap-3 rounded-[min(var(--radius-card),1.5rem)] border-[var(--border-subtle)] bg-[var(--surface-2)] p-4 sm:p-6 text-[var(--text-primary)] backdrop-blur-md',
    footer: 'size-9 items-center justify-center rounded-full border-transparent text-[var(--text-secondary)]',
    wallpaper: 'items-center gap-2 rounded-full border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white',
};

export default function SocialLinks({ placement, slug }) {
    const { t } = useLanguage();
    const reduced = useReducedMotion();
    const cards = placement === 'home';
    return (
        <div className={layouts[placement]} data-social={placement}>
            {networks.map(({ id, name, href, icon, color }) => {
                if (placement === 'wallpaper' && id === 'github') return null;
                return (
                    <motion.a
                        key={id}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={name}
                        aria-label={cards ? name + ' · ' + t('social.' + id) : name}
                        onClick={() => track('Social click', { platform: id, placement, ...(slug && { slug }) })}
                        whileHover={reduced ? undefined : { y: cards ? -4 : -2 }}
                        whileTap={reduced ? undefined : { scale: 0.97 }}
                        className={color + ' group flex border transition-colors hover:border-(--brand) hover:bg-(--brand)/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand) ' + variants[placement]}
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"
                            className={'shrink-0 transition-colors group-hover:text-(--brand) ' + (cards ? 'size-7' : 'size-4')}>
                            <path d={icon.path} />
                        </svg>
                        {cards && (
                            <>
                                <span className="text-base font-bold tracking-tight sm:text-xl">{name}</span>
                                <span className="text-sm text-[var(--text-secondary)]">{t('social.' + id)}</span>
                                <span className="mt-auto flex items-center gap-1 pt-2 text-xs font-semibold">
                                    {t('social.' + (id === 'youtube' ? 'subscribe' : id === 'steam' ? 'explore' : 'follow'))}
                                    <ArrowUpRight size={15} aria-hidden="true" />
                                </span>
                            </>
                        )}
                        {placement === 'wallpaper' && name}
                    </motion.a>
                );
            })}
        </div>
    );
}
