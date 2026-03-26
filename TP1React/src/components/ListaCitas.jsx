import "./ListaCitas.css";
import Cita from "./Cita";

function ListaCitas({ citas }) {
  return (
    <div>
      <h2>Administra tus citas</h2>

      <div className="lista">
        {citas.map((cita, index) => (
          <Cita key={index} {...cita} />
        ))}
      </div>
    </div>
  );
}

export default ListaCitas;