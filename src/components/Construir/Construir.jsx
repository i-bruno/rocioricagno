import React from 'react'
import "./Construir.css"
import Obras from '../Obras/Obras'
import { useTranslation } from "react-i18next";

const Construir = () => {
    const { t } = useTranslation();
    return (
        <div className="gridObra">
            <section className="galeria">
                < Obras obra='construir' />
            </section>
            <section className="texto">
                <h6 className='titulo'>
                    {t("arte.construir.titulo")}
                </h6>
                <div className='textoObra'>
                    <p>
                        {t("arte.construir.p1")}
                    </p>
                </div>
                <p className='textoDetalle'>
                    2021
                </p>
                {/* <section className='Botonera d-flex flex-column min-content'>
                    <div className='botones'>
                        <a href="https://vimeo.com/653312156" target='_blank' rel="noopener noreferrer"><button className="botonArana">Ver video</button></a>
                    </div>
                </section> */}
            </section>
            <section className="video">
                <iframe src="https://player.vimeo.com/video/653312156?autopause=0&amp;player_id=0&amp;app_id=58479" width="960" height="540" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Construir y sostener"></iframe>
            </section>
        </div>
    )
}

export default Construir