import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const API = 'http://localhost:3000/productos';

const Productos = () => {

    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
        <div className='container'>
            <h4 className="text-center py-4">Productos</h4>

            <table className="table text-center">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Estatus</td>
                        <td>Nombre</td>
                        <td>Precio</td>
                        <td>Stock</td>
                        <td>Imagen</td>
                        <td>Descripcion</td>
                    </tr>
                </thead>
                <tbody>
                    {datos.map((item) => (

                        <tr>
                            <td>{item.idproducto}</td>
                            <td>{item.idestatus}</td>
                            <td>{item.nombre}</td>
                            <td>${item.precio}</td>
                            <td>{item.stock}</td>
                            <td><img src={`https://assets.tuzonamarket.com/images/producto/${item.imagen}`} alt="img" className="img-fluid"/></td>
                            <td>{item.descripcion}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}

export default Productos