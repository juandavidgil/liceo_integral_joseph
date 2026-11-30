import GaleriaCeremonia from "./GaleriaCeremonia";

const archivos = import.meta.glob(
    "/src/assets/promTransicion_*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

console.log("Rutas detectadas:", Object.keys(archivos));

const imagenes = Object.values(archivos);

console.log("Total de imágenes:", imagenes.length);

function PromTransicion() {
    return (
        <GaleriaCeremonia
            titulo="Promoción Transición"
            subtitulo="PEQUEÑOS GRANDES MOMENTOS"
            descripcion="Una etapa llena de aprendizajes, sonrisas y recuerdos inolvidables."
            secciones={[
                {
                    titulo: "Nuestros pequeños graduados",
                    imagenes
                }
            ]}
        />
    );
}

export default PromTransicion;