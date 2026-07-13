import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Importamos nuestros nuevos componentes modulares
import FormularioProducto from './components/FormularioProducto';
import ListaProductos from './components/ListaProductos';

const App = () => {
  // Estado para la lista de productos
  const [productos, setProductos] = useState(() => {
    const datosGuardados = localStorage.getItem('productosPortal');
    return datosGuardados ? JSON.parse(datosGuardados) : [];
  });
  
  // Estado para el formulario
  const [formulario, setFormulario] = useState({
    codigo: '', producto: '', descripcion: '', precio: '', cantidad: '', descuento: '' 
  });

  const [modoEdicion, setModoEdicion] = useState(false);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem('productosPortal', JSON.stringify(productos));
  }, [productos]);

  // Funciones manejadoras
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modoEdicion) {
      const productosActualizados = productos.map((item) =>
        item.codigo === formulario.codigo ? formulario : item
      );
      setProductos(productosActualizados);
      setModoEdicion(false);
    } else {
      const existe = productos.find(p => p.codigo === formulario.codigo);
      if (existe) {
        alert('El código del producto ya existe.');
        return;
      }
      setProductos([...productos, formulario]);
    }
    setFormulario({ codigo: '', producto: '', descripcion: '', precio: '', cantidad: '', descuento: '' });
  };

  const eliminarProducto = (codigo) => {
    const productosFiltrados = productos.filter((item) => item.codigo !== codigo);
    setProductos(productosFiltrados);
  };

  const editarProducto = (producto) => {
    setFormulario(producto);
    setModoEdicion(true);
  };

  const productosFiltrados = productos.filter((item) =>
    item.producto.toLowerCase().includes(terminoBusqueda.toLowerCase()) || 
    item.codigo.toLowerCase().includes(terminoBusqueda.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Portal de Artículos Electrónicos</h1>
      
      <div className="row">
        <div className="col-md-4">
          <FormularioProducto 
            formulario={formulario}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            modoEdicion={modoEdicion}
            setModoEdicion={setModoEdicion}
            setFormulario={setFormulario}
          />
        </div>

        <div className="col-md-8">
          <ListaProductos 
            terminoBusqueda={terminoBusqueda}
            setTerminoBusqueda={setTerminoBusqueda}
            productosFiltrados={productosFiltrados}
            editarProducto={editarProducto}
            eliminarProducto={eliminarProducto}
          />
        </div>
      </div>
    </div>
  );
};

export default App;