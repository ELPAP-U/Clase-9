import { Link, useNavigate } from "react-router-dom"
import { MdRemoveShoppingCart } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { FaSun, FaMoon } from 'react-icons/fa'
import { useState } from "react";
import FiltroCategorias from "./Filtrocategorias";
import { useCarrito } from "../context/CarritoContext";
import MostrarCarrito from "../pages/mostrarCarrito";
const Header = ({ darkMode, toggleTheme }) => {
    const [txtbuscar, setTxtbuscar] = useState('');

    const manejoTxt = (event) => {
        setTxtbuscar(event.target.value);
    };

    const navigate = useNavigate();
    const manejoEnvio = (event) => {
        event.preventDefault();
        navigate('/busquedas', {
            state: txtbuscar,
        });

    };
    //Uso del Carrito
    const {carrito, vaciarCarrito} = useCarrito()
    return (
        <>
                <nav className="navbar navbar-expand-lg  bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">DUMMY JSON</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link to={'/inicio'} className="nav-link active" aria-current="page" href="#">Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/movil'} className="nav-link" href="#">Movil</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/laptop'} className="nav-link" href="#">Laptops</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={'/tienda'} className="nav-link" href="#">Tienda</Link>
                        </li>

                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Categorias
                            </a>
                            <ul className="dropdown-menu">
                                 <FiltroCategorias/>
                            </ul>
                        </li>
                    

                    </ul>
                    {carrito.length > 0 &&(
                        <>
                        <button 
                            className="btn btn-outline-warning"
                            data-bs-toggle="modal" data-bs-target="#mostrarCarrito"
                        >
                            <FaShoppingCart /> <span>{carrito.length}</span> 
                        </button>

                        <button className="btn btn-outline-danger m-2"
                        onClick={()=>{vaciarCarrito()}}
                        >
                        <MdRemoveShoppingCart /></button>
                        </>
                    )}
                    
                    <form className="d-flex" role="search" onSubmit={manejoEnvio}>
                        <input value={txtbuscar} onChange={manejoTxt} className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                        <button className="btn btn-outline-success" type="submit">Ok</button>
                    </form>
                    <button onClick={toggleTheme} className="btn btn-dark btn-sm ">
                        {darkMode ? <FaSun /> : <FaMoon />}
                    </button>
                </div>
            </div>
        </nav>
        <MostrarCarrito/>
        
        </>



    )
}

export default Header