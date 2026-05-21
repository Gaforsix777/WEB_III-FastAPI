import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [residentes, setResidentes] = useState([]);
  const [apartamentos, setApartamentos] = useState([]);
  const [cuotas, setCuotas] = useState([]);
  const [quejas, setQuejas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('residentes');

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8000/api/residentes').then(r => r.json()),
      fetch('http://localhost:8000/api/apartamentos').then(r => r.json()),
      fetch('http://localhost:8000/api/cuotas').then(r => r.json()),
      fetch('http://localhost:8000/api/quejas').then(r => r.json())
    ]).then(([res, apt, cuo, que]) => {
      setResidentes(res);
      setApartamentos(apt);
      setCuotas(cuo);
      setQuejas(que);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="App">
      <header className="header">
        <h1>🏢 Sistema de Gestión de Condominios</h1>
      </header>
      <nav className="tabs">
        <button className={activeTab === 'residentes' ? 'active' : ''} onClick={() => setActiveTab('residentes')}>Residentes</button>
        <button className={activeTab === 'apartamentos' ? 'active' : ''} onClick={() => setActiveTab('apartamentos')}>Apartamentos</button>
        <button className={activeTab === 'cuotas' ? 'active' : ''} onClick={() => setActiveTab('cuotas')}>Cuotas</button>
        <button className={activeTab === 'quejas' ? 'active' : ''} onClick={() => setActiveTab('quejas')}>Quejas</button>
      </nav>
      <main className="content">
        {loading ? <p>Cargando datos...</p> : (
          <>
            {activeTab === 'residentes' && (
              <div>
                <h2>Residentes ({residentes.length})</h2>
                <ul className="list">
                  {residentes.map(r => (
                    <li key={r.id}>
                      <strong>{r.nombre}</strong> - Apt: {r.apartamento} - Tel: {r.telefono}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'apartamentos' && (
              <div>
                <h2>Apartamentos ({apartamentos.length})</h2>
                <ul className="list">
                  {apartamentos.map(a => (
                    <li key={a.id}>
                      <strong>Apt {a.numero}</strong> - Piso: {a.piso} - Residente: {a.residente}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'cuotas' && (
              <div>
                <h2>Cuotas Pendientes ({cuotas.filter(c => !c.pagado).length})</h2>
                <ul className="list">
                  {cuotas.map(c => (
                    <li key={c.id}>
                      <strong>Apt {c.apartamento}</strong> - ${c.monto} - {c.pagado ? '✅ Pagado' : '❌ Pendiente'}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'quejas' && (
              <div>
                <h2>Quejas Reportadas ({quejas.length})</h2>
                <ul className="list">
                  {quejas.map(q => (
                    <li key={q.id}>
                      <strong>Apt {q.apartamento}</strong> - {q.tipo} - {q.estado}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;