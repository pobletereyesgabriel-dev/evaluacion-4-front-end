import React from 'react';

const ListaProductos = ({ 
  terminoBusqueda, 
  setTerminoBusqueda, 
  productosFiltrados, 
  editarProducto, 
  eliminarProducto 
}) => {
  return (
    <>
      <div className="card mb-3">
        <div className="card-body">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Buscar producto por código o nombre..." 
            value={terminoBusqueda} 
            onChange={(e) => setTerminoBusqueda(e.target.value)} 
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header bg-dark text-white">
          Lista de Productos
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Código</th>
                  <th>Producto</th>
                  <th>Descripción</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Descuento</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-3">No hay productos registrados o que coincidan con la búsqueda.</td>
                  </tr>
                ) : (
                  productosFiltrados.map((item) => (
                    <tr key={item.codigo}>
                      <td>{item.codigo}</td>
                      <td>{item.producto}</td>
                      <td>{item.descripcion}</td>
                      <td>${item.precio}</td>
                      <td>{item.cantidad}</td>
                      <td>{item.descuento}%</td>
                      <td>
                        <button className="btn btn-sm btn-warning me-1" onClick={() => editarProducto(item)}>Editar</button>
                        <button className="btn btn-sm btn-danger" onClick={() => eliminarProducto(item.codigo)}>Eliminar</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListaProductos;