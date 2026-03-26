import { useState } from "react";
import Formulario from "./components/Formulario";
import ListaCitas from "./components/ListaCitas";
import "./App.css";

function App() {

  const [citas, setCitas] = useState([
    {
      mascota: "Nina",
      dueño: "Martin",
      fecha: "2023-08-05",
      hora: "08:20",
      sintomas: "Le duele la pierna"
    },
    {
      mascota: "Sifon",
      dueño: "Carlos",
      fecha: "2023-08-05",
      hora: "09:24",
      sintomas: "Duerme mucho"
    }
  ]);

  return (
    <div>
      <h1>ADMINISTRADOR DE PACIENTES</h1>

      <div className="contenedor">
        <div className="columna">
          <Formulario />
        </div>

        <div className="columna">
          <ListaCitas citas={citas} />
        </div>
      </div>
    </div>
  );
}

export default App;