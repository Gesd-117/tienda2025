import React, { useRef } from 'react';
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DataTable } from 'primereact/datatable';
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/viva-dark/theme.css'
import { Column } from 'primereact/column';
import { Button } from "primereact/button";

import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';

const API = 'http://localhost:3000/productos';

const Productos2 = () => {

    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [globalFilter, setGlobalFilter] = useState('');

    const toast = useRef(null);

    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setDatos(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        getDatos();
    }, []);

    const imageBodyTemplate = (product) => {
        return <img src={`http://localhost:3000/img/${product.imagen}`} alt={product.nombre}
            style={{
                width: '120px',
                height: '120px',
                objectFit: 'cover',   // Para que no se distorsione
                borderRadius: '8px',  // Opcional: bordes redondeados
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)' // Opcional: sombra
            }}
            onError={(e) => {
                e.target.src = 'http://localhost:3000/img/default.png'; // 👈 Imagen por defecto
                e.target.style.backgroundColor = '#f5f5f5'; // 👈 Fondo si no hay imagen
            }}
        />;
    };

    // === ELIMINAR ===
    const eliminarProducto = async (producto) => {
        alert("Eliminando " + producto.nombre)
        /* try {
             const response = await fetch(`${API_PRODUCTOS}/${producto.idproducto}`, { method: 'DELETE' });
             if (!response.ok) throw new Error(`Error ${response.status}`);
             //setProductos(prev => prev.filter(p => p.idproducto !== producto.idproducto));
             toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Producto eliminado', life: 3000 });
         } catch (err) {
             toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar', life: 5000 });
         }*/
    };

    const confirmarEliminar = (producto) => {
        confirmDialog({
            message: `¿Está seguro de eliminar el producto "${producto.nombre}"?`,
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Sí, eliminar',
            rejectLabel: 'Cancelar',
            acceptClassName: 'p-button-danger',
            accept: () => eliminarProducto(producto)
        });
    };




    const actionBodyTemplate = (rowData) => {
        return (
            <div className="flex justify-content-center gap-2">
                <button
                    icon="pi pi-pencil"
                    rounded
                    text
                    severity="info"
                    className="btn btn-info btn-sm me-2"
                //onClick={() => abrirModalEdicion(rowData)}
                >Editar
                </button>
                <button
                    icon="pi pi-trash"
                    rounded
                    text
                    severity="danger"
                    className="btn btn-danger btn-sm"
                    onClick={() => confirmarEliminar(rowData)}
                >Eliminar
                </button>
            </div>
        );
    };

    const actionBodyTemplate2 = (rowData) => {
        return (
            <div className="flex justify-content-center gap-2">
                <Button
                    icon="pi pi-pencil"
                    rounded
                    text
                    severity="info"
                    onClick={() => abrirModalEdicion(rowData)}
                />
                <Button
                    icon="pi pi-trash"
                    rounded
                    text
                    severity="danger"
                    onClick={() => confirmarEliminar(rowData)}
                />
            </div>
        );
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar</h4>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className='container-fluid'>
            <Toast ref={toast} />
            <ConfirmDialog />
            <h4 className="text-center py-4">Productos con PrimeReact</h4>
            <div className='row py-2'>
                <div className='col-md-11 mb-3'>
                    <input
                        type="text"
                        placeholder="Buscar en productos..."
                        className="form-control"
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                    />
                </div>
                <div className='col-md-1 text-end mb-3'>
                    <Button
                        label="Agregar Producto"
                        icon="pi pi-plus"
                        onClick={() => setModalVisible(true)}
                        className="p-button-success"
                    />
                </div>
            </div>
            <div className="">
                <DataTable
                    value={datos}
                    paginator rows={25}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    tableStyle={{ minWidth: '50rem' }}
                    globalFilter={globalFilter}
                >
                    <Column field="idproducto" sortable header="ID"></Column>
                    <Column header="Image" body={imageBodyTemplate}></Column>
                    <Column field="nombre" sortable header="nombre"></Column>
                    <Column field="precio" sortable header="Precio"></Column>
                    <Column field="stock" sortable header="Stock"></Column>
                    <Column field="total" sortable header="Total"></Column>
                    <Column header="Acciones" body={actionBodyTemplate} />
                    <Column header="Acciones" body={actionBodyTemplate2} />
                </DataTable>
            </div>

        </div>
    )
}

export default Productos2