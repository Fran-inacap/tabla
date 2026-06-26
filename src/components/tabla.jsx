import { useState, useEffect } from 'react';

function Tabla() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarProductos() {
      try {
        const response = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('No se pudo cargar la lista de productos.');
        }

        const data = await response.json();
        setProductos(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error);
        }
      }
    }

    cargarProductos();
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1>Productos</h1>
      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Precio</th>
            <th>Categoría</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(producto => (
            <tr key={producto.id}>
              <td>{producto.title}</td>
              <td>{producto.price}</td>
              <td>{producto.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Tabla;
