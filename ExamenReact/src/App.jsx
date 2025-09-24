import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import { useEmployees } from "./hooks/useEmployees";

function App() {
  const { employees, loading, addEmployee } = useEmployees();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6"> Examen - Gestión de Empleados</h1>
      <EmployeeForm onAdd={addEmployee} />
      <EmployeeList employees={employees} loading={loading} />
    </div>
  );
}

export default App;
