import GaleriaCeremonia from "./GaleriaCeremonia";

const archivos = import.meta.glob(
    "/src/assets/clausura2026_*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

console.log("Rutas detectadas:", Object.keys(archivos));

const imagenes = Object.values(archivos);

console.log("Total de imágenes:", imagenes.length);

function Clausura2026() {
    return (
        <GaleriaCeremonia
            titulo="Clausura 2026"
            subtitulo="UN AÑO PARA RECORDAR"
            descripcion="Un año de experiencias, aprendizajes y momentos inolvidables."
            secciones={[
                {
                    titulo: "Nuestros recuerdos de 2026",
                    imagenes
                }
            ]}
        />
    );
}

export default Clausura2026;