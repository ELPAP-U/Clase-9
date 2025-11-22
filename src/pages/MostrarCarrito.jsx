import { useEffect, useState } from "react";
import { useCarrito } from "../context/CarritoContext"
import { formatCurrency, formatNumber } from "../util/funciones"
import { CiCircleMinus,CiCirclePlus } from "react-icons/ci";
import { FaRegCircleXmark } from "react-icons/fa6";


const MostrarCarrito = () => {
    const {carrito, actualizarCantidad, eliminarDelCarrito} = useCarrito()
    const [total, setTotal] = useState(0);
    const [totalItems, setTotalItems] = useState(0);

    // Calcular total cada vez que cambia el carrito
    useEffect(() => {
        const suma = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
        setTotal(suma);
        const items = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        setTotalItems(items);
    }, [carrito]);
  return (
   
<div className="modal fade" id="mostrarCarrito" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-xl">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5 text-danger" id="exampleModalLabel">Detalle de la compra</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
      </div>
      <div className="modal-body">
        <table className="table table-bordered table-dark">
            <thead>
                <tr className="text-center bg-info">
                    <th>
                        foto
                    </th>
                    <th>
                        nombre
                    </th>
                    <th>
                        precio
                    </th>
                    <th>
                        cantidad
                    </th>
                    <th>
                        total
                    </th>
                    
                </tr>
            </thead>
            <tbody className="table-group-divider">
                {carrito.map((item)=>(
                    <tr className="text-center bg-info table-group-divider">
                    <td>
                        <img src={item.thumbnail} alt="" width={100} />
                    </td>
                    <td>
                        {item.title}
                    </td>
                    <td>
                        {formatCurrency(item.price)}
                    </td>
                    <td>
                        {formatNumber(item.cantidad)}
                    </td>
                    <td>
                        {item.cantidad*item.price}
                    </td>
                    <td>
                        <button className="btn text-danger fs-3"
                        title="restar"
                        onClick={()=>{actualizarCantidad(item.id, (item.cantidad-1))}}>
                            <CiCircleMinus />
                            </button>
                        <button className="btn text-success fs-3"
                        title="sumar"
                        onClick={()=>{actualizarCantidad(item.id, (item.cantidad + 1) )}}>
                            <CiCirclePlus />
                            </button>
                        <button className="btn text-warning fs-3"
                        title="Eliminar el producto"
                        onClick={()=>{eliminarDelCarrito(item.id)}}>
                            <FaRegCircleXmark />
                            </button>
                    </td>
                    
                </tr>
                ))}
                
            </tbody>
            <tfoot>
                <tr>
                    <td colSpan={3} className="text-end" >Total: </td>
                    <td className="text-center">{formatNumber(totalItems)}</td>
                    <td className="text-end">{formatCurrency(total)}</td>
                </tr>
            </tfoot>
        </table>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>

  )
}

export default MostrarCarrito
