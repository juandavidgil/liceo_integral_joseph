import "./App.css";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Navbar from "./componentes/Navbar";
import Hero from "./componentes/Hero";
import Razon from "./componentes/Razon";
import Oferta from "./componentes/Oferta";
import Footer from "./componentes/Footer";
import Contacto from "./componentes/Contacto";
import Areas from "./componentes/Areas";
import Nosotros from "./componentes/Nosotros";
import Galeria from "./componentes/Galeria";
import Cultural from "./componentes/Cultural";
import Despedida from "./componentes/Despedida";
import Tematica from "./componentes/Tematica";

import Grados from "./componentes/grados/Grados";
import PromGrado from "./componentes/grados/PromGrado";
import PromTransicion from "./componentes/grados/PromTransicion";
import ClausuraKids from "./componentes/grados/ClausuraKids";
import Clausura2026 from "./componentes/grados/Clausura2026";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={
                        <>
                            <Navbar />
                            <Hero />
                            <Razon />
                            <Oferta />
                            <Areas />
                            <Nosotros />
                            <Galeria />
                            <Cultural />
                            <Despedida />
                            <Tematica />
                            <Contacto />
                            <Footer />
                        </>
                    }
                />

                <Route path="/grados" element={<Grados />} />

                <Route
                    path="/grados/promocion-grado"
                    element={<PromGrado />}
                />

                <Route
                    path="/grados/promocion-transicion"
                    element={<PromTransicion />}
                />

                <Route
                    path="/grados/clausura-kids"
                    element={<ClausuraKids />}
                />

                <Route
                    path="/grados/clausura-2026"
                    element={<Clausura2026 />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;