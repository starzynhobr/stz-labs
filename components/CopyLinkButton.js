"use client";

import { useState } from 'react';
import { Button } from './ui/Button';

export default function CopyLinkButton({ url, label, copiedLabel }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
        } catch {
            // Sem permissão de cópia, o endereço continua na barra do navegador.
        }
    };

    return <Button type="button" variant="secondary" onClick={copy} aria-live="polite">{copied ? copiedLabel : label}</Button>;
}
