import './App.css';

function App() {
  // Datos de ejemplo
  const empleados = [
    {
      sapId: '1001',
      nombre: 'Juan Pérez',
      puesto: 'Analista',
      area: 'TI',
      entrada: '08:00',
      salida: '17:00',
      duracion: '9h',
      estado: 'Presente',
    },
    {
      sapId: '1002',
      nombre: 'María López',
      puesto: 'Administrativa',
      area: 'RRHH',
      entrada: '09:00',
      salida: '18:00',
      duracion: '9h',
      estado: 'Tarde',
    },
    // Puedes agregar más empleados aquí
  ];

  return (
    <div className="App">
      <h1>Hola Mundo</h1>
      <table border="1" style={{ margin: '20px auto', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>SAP ID</th>
            <th>Empleado</th>
            <th>Puesto</th>
            <th>Área</th>
            <th>Entrada</th>
            <th>Salida</th>
            <th>Duración</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map((emp) => (
            <tr key={emp.sapId}>
              <td>{emp.sapId}</td>
              <td>{emp.nombre}</td>
              <td>{emp.puesto}</td>
              <td>{emp.area}</td>
              <td>{emp.entrada}</td>
              <td>{emp.salida}</td>
              <td>{emp.duracion}</td>
              <td>{emp.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
