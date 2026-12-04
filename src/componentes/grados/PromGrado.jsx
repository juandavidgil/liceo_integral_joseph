
import GaleriaCeremonia from "./GaleriaCeremonia";

const archivosProm5 = import.meta.glob(
    "/src/assets/prom5-*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

const archivosGrado = import.meta.glob(
    "/src/assets/grado-*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

const imagenesProm5 = Object.values(archivosProm5).sort();
const imagenesGrado = Object.values(archivosGrado).sort();

console.log("Promoción quinto:", imagenesProm5.length);
console.log("Ceremonia grados:", imagenesGrado.length);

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
