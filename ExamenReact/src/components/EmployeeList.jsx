export default function EmployeeList({ employees, loading }) {
  if (loading) return <p className="text-center text-blue-500">Cargando...</p>;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-3">📋 Lista de Empleados</h2>
      <table className="min-w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Nombre</th>
            <th className="p-2 border">DNI</th>
            <th className="p-2 border">Dirección</th>
            <th className="p-2 border">Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="hover:bg-gray-100">
              <td className="p-2 border">{emp.nombre}</td>
              <td className="p-2 border">{emp.dni}</td>
              <td className="p-2 border">{emp.direccion}</td>
              <td className="p-2 border">{emp.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
