import { useState } from 'react';
import './App.css';

// Interfaz para los datos de la comisión
interface Comision {
  vendedor: string;
  totalVendido: number;
  reglaAplicada: string;
  comisionCalculada: number;
}

function App() {
  // Estados para los datos, fechas, carga y errores
  const [comisiones, setComisiones] = useState<Comision[]>([]);
  const [fechaInicio, setFechaInicio] = useState('2025-06-01');
  const [fechaFin, setFechaFin] = useState('2025-06-30');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Función para obtener los datos de la API
  const handleCalcularComisiones = async () => {
    setLoading(true);
    setError(null);
    setComisiones([]);

    try {
      const response = await fetch('https://minicore-cloned.onrender.com/api/core/calcular', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fechaInicio, fechaFin }),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText || 'No se pudo conectar a la API'}`);
      }

      const data: Comision[] = await response.json();
      setComisiones(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Cálculo de Comisiones</h1>
        <div className="form-container">
          <div>
            <label htmlFor="fechaInicio">Fecha Inicio:</label>
            <input
              type="date"
              id="fechaInicio"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="fechaFin">Fecha Fin:</label>
            <input
              type="date"
              id="fechaFin"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
            />
          </div>
          <button onClick={handleCalcularComisiones} disabled={loading}>
            {loading ? 'Calculando...' : 'Calcular Comisiones'}
          </button>
        </div>

        {error && <p className="error">Error: {error}</p>}

        {comisiones.length > 0 && (
          <table className="comisiones-table">
            <thead>
              <tr>
                <th>Vendedor</th>
                <th>Total Vendido</th>
                <th>Regla Aplicada</th>
                <th>Comisión Calculada</th>
              </tr>
            </thead>
            <tbody>
              {comisiones.map((comision, index) => (
                <tr key={index}>
                  <td>{comision.vendedor}</td>
                  <td>{comision.totalVendido.toFixed(2)}</td>
                  <td>{comision.reglaAplicada}</td>
                  <td>{comision.comisionCalculada.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </header>
    </div>
  );
}

export default App;
