import React from 'react';

const FormularioProducto = ({ 
  formulario, 
  handleChange, 
  handleSubmit, 
  modoEdicion, 
  setModoEdicion, 
  setFormulario 
}) => {
  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        {modoEdicion ? 'Modificar Producto' : 'Agregar Producto'}
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Código</label>
            <input type="text" className="form-control" name="codigo" value={formulario.codigo} onChange={handleChange} required disabled={modoEdicion} />
          </div>
          <div className="mb-3">
            <label>Producto</label>
            <input type="text" className="form-control" name="producto" value={formulario.producto} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Descripción</label>
            <textarea className="form-control" name="descripcion" value={formulario.descripcion} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Precio ($)</label>
            <input type="number" className="form-control" name="precio" value={formulario.precio} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Cantidad</label>
            <input type="number" className="form-control" name="cantidad" value={formulario.cantidad} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Descuento (%)</label>
            <input type="number" className="form-control" name="descuento" value={formulario.descuento} onChange={handleChange} required />
          </div>
          <button type="submit" className={`btn w-100 ${modoEdicion ? 'btn-warning' : 'btn-success'}`}>
            {modoEdicion ? 'Actualizar' : 'Guardar'}
          </button>
          {modoEdicion && (
            <button type="button" className="btn btn-secondary w-100 mt-2" onClick={() => {
              setModoEdicion(false);
              setFormulario({ codigo: '', producto: '', descripcion: '', precio: '', cantidad: '', descuento: '' });
            }}>Cancelar</button>
          )}
        </form>
      </div>
    </div>
  );
};

export default FormularioProducto;