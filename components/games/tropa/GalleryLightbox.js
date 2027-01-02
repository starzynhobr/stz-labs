'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { fill } from '@/lib/games/text';

export default function GalleryLightbox({ images, ui }) {
    const dialogRef = useRef(null);
    const triggerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(null);

    const isOpen = activeIndex !== null;
    const current = isOpen ? images[activeIndex] : null;

    const openAt = (index, buttonEl) => {
        triggerRef.current = buttonEl || null;
        setActiveIndex(index);
    };

    const closeModal = () => {
        const dialog = dialogRef.current;
        if (dialog && dialog.open) dialog.close();
        setActiveIndex(null);
        if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
            triggerRef.current.focus();
        }
    };

    const step = (delta) => {
        setActiveIndex((prev) => {
            if (prev === null) return null;
            return (prev + delta + images.length) % images.length;
        });
    };

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (isOpen && !dialog.open) {
            dialog.showModal();
        }
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (event) => {
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, images.length]);

    return (
        <section className="tropa-gallery tropa-dark" id="galeria" aria-labelledby="tropa-gallery-title">
            <div className="tropa-wrap">
                <div className="tropa-gallery-head">
                    <h2 id="tropa-gallery-title" className="tropa-h2">
                        {ui.galleryTitle}
                    </h2>
                    <p className="tropa-gallery-hint">{ui.galleryHint}</p>
                </div>

                <div className="tropa-gallery-mosaic">
                    {images.map((item, index) => (
                        <button
                            key={item.src}
                            type="button"
                            className="tropa-gallery-tile"
                            onClick={(e) => openAt(index, e.currentTarget)}
                            aria-label={fill(ui.enlarge, { alt: item.alt })}
                        >
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                sizes={
                                    index === 5
                                        ? '(max-width: 760px) 94vw, 1112px'
                                        : index === 0
                                          ? '(max-width: 760px) 94vw, 660px'
                                          : '(max-width: 760px) 94vw, 420px'
                                }
                                style={{ objectFit: 'cover' }}
                            />
                            <span className="tropa-gallery-tile-cap">{item.alt}</span>
                        </button>
                    ))}
                </div>
            </div>

            <dialog
                ref={dialogRef}
                className="tropa-dialog"
                aria-label={ui.viewer}
                onCancel={(e) => {
                    e.preventDefault();
                    closeModal();
                }}
                onClick={(e) => {
                    if (e.target === dialogRef.current) closeModal();
                }}
            >
                {current ? (
                    <>
                        <div className="tropa-dialog-bar">
                            <span className="tropa-dialog-counter">
                                {fill(ui.counter, { n: activeIndex + 1, total: images.length })}
                            </span>
                            <button
                                type="button"
                                className="tropa-dialog-close"
                                onClick={closeModal}
                            >
                                {ui.close}
                            </button>
                        </div>
                        <div className="tropa-dialog-stage">
                            <Image
                                src={current.src}
                                alt={current.alt}
                                width={1920}
                                height={1080}
                                sizes="94vw"
                                className="tropa-dialog-img"
                            />
                        </div>
                        <div className="tropa-dialog-foot">
                            <p className="tropa-dialog-caption">{current.alt}</p>
                            <div className="tropa-dialog-nav">
                                <button
                                    type="button"
                                    className="tropa-btn-wood"
                                    onClick={() => step(-1)}
                                >
                                    {ui.previous}
                                </button>
                                <button
                                    type="button"
                                    className="tropa-btn-wood"
                                    onClick={() => step(1)}
                                >
                                    {ui.next}
                                </button>
                            </div>
                        </div>
                    </>
                ) : null}
            </dialog>
        </section>
    );
}
