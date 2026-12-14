import React from 'react'

import { useEffect } from 'react';

export default function Catalogo() {
    // Bloquea el scroll de la página para que solo quede el del catálogo
    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        const prevHtml = html.style.overflow;
        const prevBody = body.style.overflow;
        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';
        return () => {
            html.style.overflow = prevHtml;
            body.style.overflow = prevBody;
        };
    }, []);

    return (
        <iframe
            src={`${import.meta.env.BASE_URL}catalogo.html`}
            title="Catálogo de obras de Rocío Ricagno"
            style={{
                position: 'fixed',
                inset: 0,
                width: '100%',
                height: '100%',
                border: 0,
                zIndex: 9999,
                background: '#fff',
            }}
        />
    );
}
