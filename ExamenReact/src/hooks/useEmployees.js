import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const API_URL = "https://674c84c054e1fca9290cd05f.mockapi.io/api/examen/empleado";

export function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      Swal.fire("Error", "No se pudo obtener la lista de empleados", "error");
    } finally {
      setLoading(false);
    }
  };

  const addEmployee = async (employee) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee),
      });
      if (res.ok) {
        Swal.fire("Éxito", "Empleado agregado correctamente", "success");
        fetchEmployees();
      } else {
        throw new Error("Error al registrar");
      }
    } catch (error) {
      Swal.fire("Error", "No se pudo agregar el empleado", "error");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return { employees, loading, addEmployee };
}
