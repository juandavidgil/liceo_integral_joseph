import GaleriaCeremonia from "./GaleriaCeremonia";

const archivosProm5 = import.meta.glob(
    "/src/assets/Prom5_*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

const archivosGrado = import.meta.glob(
    "/src/assets/grado_*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

console.log("Rutas Prom5:", Object.keys(archivosProm5));
console.log("Rutas Grado:", Object.keys(archivosGrado));

const imagenesProm5 = Object.values(archivosProm5);
const imagenesGrado = Object.values(archivosGrado);

console.log("Total Prom5:", imagenesProm5.length);
console.log("Total Grado:", imagenesGrado.length);

function PromGrado() {
    return (
        <GaleriaCeremonia
            titulo="Promoción de Grado"
            subtitulo="UNA META ALCANZADA"
            descripcion="Recordamos los momentos especiales de nuestros estudiantes y su camino hacia nuevas oportunidades."
            secciones={[
                {
                    titulo: "Promoción Quinto",
                    imagenes: imagenesProm5
                },
                {
                    titulo: "Ceremonia de Grados",
                    imagenes: imagenesGrado
                }
            ]}
        />
    );
}

export default PromGrado;