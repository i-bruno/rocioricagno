import React from 'react'
import "./Monte.css"
import Obras from '../Obras/Obras'
import { useTranslation } from "react-i18next";

const Monte = () => {
    const { t } = useTranslation();
    return (
        <div className="gridObra">
            <section className="galeria">
                < Obras obra='monte' />
            </section>

            <section class="texto">
                <h6 className='titulo'>
                    {t("arte.monte.titulo")}
                </h6>
                <p className='textoDetalle'>
                    Sublimado y bordado sobre tela
                </p>
                <p className='textoDetalle'>
                    2024
                </p>
                <p className='textoDetalle'>
                    19 x 23 cm
                </p>
                <div className='textoObra'>
                    <p>
                        {t("arte.monte.p1")}
                    </p>
                </div>
            </section>
        </div>
    )
}

export default Monte