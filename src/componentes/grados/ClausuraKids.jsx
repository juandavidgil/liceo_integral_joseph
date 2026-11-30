import GaleriaCeremonia from "./GaleriaCeremonia";

const archivos = import.meta.glob(
    "/src/assets/clausuraKids_*.jpeg",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

console.log("Rutas detectadas:", Object.keys(archivos));

const imagenes = Object.values(archivos);

console.log("Total de imágenes:", imagenes.length);

function ClausuraKids() {
    return (
        <GaleriaCeremonia
            titulo="Clausura Kids"
            subtitulo="RECUERDOS PARA SIEMPRE"
            descripcion="Celebramos cada sonrisa, cada aprendizaje y cada momento compartido."
            secciones={[
                {
                    titulo: "Nuestra clausura",
                    imagenes
                }
            ]}
        />
    );
}

export default ClausuraKids;