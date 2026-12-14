import React from 'react'
import "./Textos.css"
import Obras from '../Obras/Obras'
import { useTranslation } from "react-i18next";
import Redes from '../Redes/Redes';

const Textos = () => {
    return (
        <>
            <div className='contenedorContacto'>
                <img src="./img/web/portada.webp" alt="cumulo de te" className='imgContacto' />
                <h6>
                    <b>SECCIÓN EN CONSTRUCCIÓN</b>
                </h6>
                <Redes />
            </div>
        </>
    )
}

export default Textos