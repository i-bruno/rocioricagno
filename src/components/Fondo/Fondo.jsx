import React from 'react'
import "./Fondo.css"
import Obras from '../Obras/Obras'
import { useTranslation } from "react-i18next";

const Fondo = () => {
    const { t } = useTranslation();

    return (
        <div className="gridObra">
            <section className="galeria">
                < Obras obra='fondo' />
            </section>

            <section class="texto">
                <h6 className='titulo'>
                    {t("arte.fondo.titulo")}
                </h6>
                <p className='textoDetalle'>
                    {t("arte.fondo.sub")}
                </p>
                <p className='textoDetalle'>
                    2024
                </p>
                <p className='textoDetalle'>
                    50 x 70 cm
                </p>
            </section>
        </div>
    )
}

export default Fondo