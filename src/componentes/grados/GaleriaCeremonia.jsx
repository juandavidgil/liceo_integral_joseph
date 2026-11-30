
import { useState } from "react";
import { Link } from "react-router-dom";
import "./GaleriaCeremonia.css";

function GaleriaCeremonia({ titulo, subtitulo, descripcion, secciones }) {
    const [imagenActiva, setImagenActiva] = useState(null);

    const todasLasImagenes = secciones.flatMap(
    seccion => seccion.imagenes || []
);
console.log("Imágenes recibidas:", todasLasImagenes);
console.log("Cantidad de imágenes:", todasLasImagenes.length);
    const cambiarImagen = (direccion) => {
        setImagenActiva(actual => {
            const nuevoIndice = actual + direccion;

            if (nuevoIndice < 0) {
                return todasLasImagenes.length - 1;
            }

            if (nuevoIndice >= todasLasImagenes.length) {
                return 0;
            }

            return nuevoIndice;
        });
    };

    return (
        <main className="ceremonia-page">

            <header className="ceremonia-header">
                <Link to="/grados" className="ceremonia-volver">
                    ← Volver a grados y clausuras
                </Link>

                <span>{subtitulo}</span>

                <h1>{titulo}</h1>

                <p>{descripcion}</p>

                <div className="ceremonia-linea"></div>
            </header>

            {secciones.map((seccion, indice) => (
                <section className="ceremonia-seccion" key={seccion.titulo}>
                    <div className="ceremonia-seccion-titulo">
                        <span>0{indice + 1}</span>
                        <div>
                            <h2>{seccion.titulo}</h2>
                            {seccion.descripcion && (
                                <p>{seccion.descripcion}</p>
                            )}
                        </div>
                    </div>

                    <div className="ceremonia-galeria">
                        {seccion.imagenes.map((imagen) => {
                            const indiceGlobal = todasLasImagenes.indexOf(imagen);

                            return (
                                <button
                                    className="ceremonia-foto"
                                    key={imagen}
                                    onClick={() => setImagenActiva(indiceGlobal)}
                                    aria-label={`Ampliar fotografía ${indiceGlobal + 1}`}
                                >
                                    <img
                                        src={imagen}
                                        alt={`${seccion.titulo} - fotografía ${indiceGlobal + 1}`}
                                        loading="lazy"
                                    />
                                    <span>+</span>
                                </button>
                            );
                        })}
                    </div>
                </section>
            ))}

            <footer className="ceremonia-footer">
                <h2>Gracias por ser parte de estos momentos.</h2>
                <Link to="/grados">Volver a todas las ceremonias</Link>
            </footer>

            {imagenActiva !== null && (
                <div
                    className="ceremonia-lightbox"
                    onClick={() => setImagenActiva(null)}
                >
                    <button
                        className="ceremonia-cerrar"
                        onClick={() => setImagenActiva(null)}
                        aria-label="Cerrar fotografía"
                    >
                        ×
                    </button>

                    <button
                        className="ceremonia-anterior"
                        onClick={(e) => {
                            e.stopPropagation();
                            cambiarImagen(-1);
                        }}
                        aria-label="Fotografía anterior"
                    >
                        ‹
                    </button>

                    <img
                        src={todasLasImagenes[imagenActiva]}
                        alt={`Fotografía ${imagenActiva + 1}`}
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        className="ceremonia-siguiente"
                        onClick={(e) => {
                            e.stopPropagation();
                            cambiarImagen(1);
                        }}
                        aria-label="Fotografía siguiente"
                    >
                        ›
                    </button>

                    <span className="ceremonia-contador">
                        {imagenActiva + 1} / {todasLasImagenes.length}
                    </span>
                </div>
            )}

        </main>
    );
}

export default GaleriaCeremonia;
