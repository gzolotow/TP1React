import "./Formulario.css";

function Formulario() {
  return (
    <div>
      <h2>Crear mi cita</h2>

      <form>
        <input placeholder="Nombre Mascota" />
        <input placeholder="Nombre Dueño" />
        <input type="date" />
        <input type="time" />
        <textarea placeholder="Síntomas"></textarea>

        <button>Agregar Cita</button>
      </form>
    </div>
  );
}

export default Formulario;