import React from "react";
import { Link } from "react-router-dom";
import "./Grados.css";

import gradoImg from "/src/assets/Prom5-8.jpeg";
import transicionImg from "/src/assets/PromTransicion-13.jpeg";
import kidsImg from "/src/assets/ClausuraKids-1.jpeg";
import clausuraImg from "/src/assets/Clausura2026-2.jpeg";

const ceremonias = [
    {
        titulo: "Promoción de grado",
        descripcion: "Celebramos el esfuerzo, la dedicación y los nuevos comienzos.",
        ruta: "/grados/promocion-grado",
        imagen: gradoImg
    },
    {
        titulo: "Promoción de transición",
        descripcion: "Un pequeño paso para grandes sueños y aventuras.",
        ruta: "/grados/promocion-transicion",
        imagen: transicionImg
    },
    {
        titulo: "Clausura sede Kids",
        descripcion: "Un año lleno de aprendizajes, sonrisas y momentos especiales.",
        ruta: "/grados/clausura-kids",
        imagen: kidsImg
    },
    {
        titulo: "Clausura 2026",
        descripcion: "Recordamos los momentos que hicieron especial este año.",
        ruta: "/grados/clausura-2026",
        imagen: clausuraImg
    }
];

function Grados() {
    return (
        <main className="grados">
            <div className="grados-volver-container">
    <Link to="/" className="grados-volver">
        ← Volver al inicio
    </Link>
</div>

            <header className="grados-header">
                <span className="grados-subtitulo">
                    MOMENTOS ESPECIALES
                </span>

                <h1>Nuestros grados y clausuras</h1>

                <p>
                    Celebramos cada logro, cada sonrisa y cada
                    experiencia que forma parte de nuestra historia.
                </p>
            </header>

            <section className="grados-grid">
                {ceremonias.map((ceremonia, index) => (
                    <article className="grado-card" key={index}>
                        <div
                            className="grado-card-imagen"
                            style={{
                                backgroundImage: `url(${ceremonia.imagen})`
                            }}
                        >
                            <span className="grado-card-numero">
                                0{index + 1}
                            </span>
                        </div>

                        <div className="grado-card-contenido">
                            <h2>{ceremonia.titulo}</h2>

                            <p>{ceremonia.descripcion}</p>

                            <Link
                                to={ceremonia.ruta}
                                className="grado-card-boton"
                            >
                                Ver ceremonia →
                            </Link>
                        </div>
                    </article>
                ))}
            </section>

        </main>
    );
}

export default Grados;