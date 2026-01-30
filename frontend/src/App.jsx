import { useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    // We use an environment variable for the API URL
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setStatus("Connected to Backend");
      })
      .catch(() => setStatus("Backend Unreachable"));
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>DevOps Project Dashboard</h1>
      <p>Status: <strong>{status}</strong></p>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} - ${p.price}</li>
        ))}
      </ul>
    </div>
  )
}

export default App