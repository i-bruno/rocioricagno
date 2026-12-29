import React from 'react'
import "./Casa.css"
import Obras from '../Obras/Obras'
import { useTranslation } from "react-i18next";

const Casa = () => {
    const { t } = useTranslation();

    return (
        <div className="gridObra">
            <section className="galeria">
                < Obras obra='casa' />
            </section>

            <section class="texto">
                <h6 className='titulo'>
                    {t("arte.casa.titulo")}
                </h6>
                <p className='textoDetalle'>
                    {t("arte.casa.sub")}
                </p>
                <p className='textoDetalle'>
                    2023
                </p>
                <p className='textoDetalle'>
                    130 x 120 cm
                </p>
            </section>
        </div>
    )
}

export default Casa