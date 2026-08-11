import "./EjercicioB.css";

// Crear un componente Producto que muestre nombre, precio, descripción y un botón.
const EjercicioB = ({
  nombre = "Dell Alienware M15",
  precio = 2128,
  descontado = precio + precio * 0.18,
  descripcion = "Laptop gamer de alta gama con procesador Intel Core i7, tarjeta gráfica NVIDIA GeForce RTX 3070 y pantalla de 15.6 pulgadas.",
  imagen = "https://www.acomputerservice.com.pe/3195-large_default/notebook-gaming-dell-alienware-m15-r7-156-qhd-240hz-i7-12700h-23ghz-32gb-1tb-ssd-nvidia-geforce-rtx-3070ti-8gb-gddr6.jpg",
}) => {
  return (
    <div className="producto">
      <div className="productoMarco">
        <img
          src={imagen}
          alt={`Foto del producto ${nombre}`}
          className="productoImagen"
        />
      </div>

      <div className="productoInformacion">
        <h2 className="productoNombre">{nombre}</h2>
        <p className="productoPrecio">Precio original: {precio}</p>
        <p className="precioDescontado">
          Precio después del IGV:{" "}
          <span className="precioNuevo">{descontado.toFixed(2)}</span>
        </p>
        {
            precio > 2000 ? (
                <span className="caro">Este producto es caro</span>
            ) : (
                <span className="barato">Este producto es barato</span>
            )
        }
        <p className="productoDescripcion">{descripcion}</p>
        <button className="productoBoton" type="button">Comprar</button>
      </div>
    </div>
  );
};

export default EjercicioB;
