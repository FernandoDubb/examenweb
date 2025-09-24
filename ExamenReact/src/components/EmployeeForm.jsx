import { useState } from "react";
import Swal from "sweetalert2";

export default function EmployeeForm({ onAdd }) {
  const [form, setForm] = useState({ nombre: "", dni: "", direccion: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.dni || !form.direccion || !form.email) {
      Swal.fire("Validación", "Todos los campos son obligatorios", "warning");
      return;
    }

    if (!validateEmail(form.email)) {
      Swal.fire("Validación", "El email no es válido", "warning");
      return;
    }

    onAdd(form);
    setForm({ nombre: "", dni: "", direccion: "", email: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto"
    >
      <h2 className="text-lg font-bold mb-4">➕ Agregar Empleado</h2>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <input
        type="text"
        name="dni"
        placeholder="DNI"
        value={form.dni}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <input
        type="text"
        name="direccion"
        placeholder="Dirección"
        value={form.direccion}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
      >
        Guardar
      </button>
    </form>
  );
}
