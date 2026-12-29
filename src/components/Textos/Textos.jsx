import React from 'react'
import "./Textos.css"
import { useTranslation } from "react-i18next";


const Textos = () => {
    return (
        <>
            <section className="contenedorTexto">
                <h6><b>Textos que acompañaron la exposición <i>Insular</i> realizada en el Archivo General de la Nación</b></h6>
                <sub>Noviembre 2025</sub>
                <p>El Archivo General de la Nación es uno de los principales custodios de la memoria documental del Estado Nacional. Su finalidad es reunir, ordenar, conservar y difundir la documentación que constituye las fuentes de la historia, memoria institucional y garantía de derechos individuales y colectivos.</p>
                <p>El acervo que conserva es inmenso y abarca múltiples soportes y períodos históricos: entre los cuales se encuentran documentos vinculados al bajo delta del Paraná, tema central en la obra de la artista Rocío Ricagno.</p>
                <p>En esta oportunidad, la artista toma material audiovisual del AGN para acompañar el relato de su obra y continuar indagando en la memoria colectiva del territorio, práctica que mantiene hace varios años, construyendo un archivo propio a partir de la selección y recolección de fotografías, anotaciones, dibujos, testimonios, cartas, objetos, entre otras cosas.</p>
                <p>Insular está compuesta por una serie de obras realizadas entre el año 2020 y 2025 vinculadas al Delta de Buenos Aires y da cuenta del recorrido realizado por la artista bajo la metodología de archivo, incorporando distintas técnicas y resoluciones en su proceso pero conservando la estrategia de trabajo. De esta forma, el archivo trasciende el objeto físico para convertirse en un concepto que abarca memoria, historia, información y construcción de conocimiento desde el hacer artístico y poético.</p>
                <aside className="firma">
                    <p><b>A. Belén Callegarich</b></p>
                    <p>Coordinadora del Departamento Documentos Escritos</p>
                    <p>Archivo General de la Nación (Argentina)</p>
                </aside>
                <hr />
                <h6>Las Islas del Delta</h6>
                <p>Las islas mutan, en un constante proceso creador y el Delta es su laberinto. Pobladas por guaraníes desde el siglo XV, los conquistadores españoles limitaron su ocupación a unas pocas explotaciones agrarias permanentes sujetas a las interrupciones ocasionales y devastadores de las crecientes extraordinarias del Paraná, ese mismo río que abriera camino entre el Paraguay y Buenos Aires, por el cual bajaban las Garandumbas con su carga de cueros, tabaco y yerba mate.</p>
                <p>Durante los tiempos de la colonia proveyeron de fruta y maderas silvestres y allí tuvieron base carboneros y montaraces y, en tiempos de las guerras de la revolución y de las luchas civiles, ocultaron desertores y bandoleros piratas por las aguas.</p>
                <p>Sin embargo, para los contemporáneos ilustrados de la segunda mitad del siglo XIX el Delta se presentó como un espacio novedoso y experimental, un “desierto verde” para ocupar y “civilizar”. Y así fue. Pronto, su colonización vino de la mano de las élites porteñas, con sus quintas de retiro para el descanso, y de los inmigrantes y criollos quienes, transformados en carapachos, dieron con su vida austera y el trabajo arduo y tesonero, un sentido económico a una tierra generosa en sus frutos y en el encanto de su naturaleza, pero difícil de domeñar. Así es Delta.</p>
                <aside className="firma">
                    <p><b>Sergio D. Robles</b></p>
                    <p>Autor del libro <i>El Delta del Paraná.</i> <br />Territorio, población, producción, prácticas sociales y gobierno <br /> en una región de frontera. (1750 - 1870)</p> 
                </aside>
            </section>
        </>
    )
}

export default Textos