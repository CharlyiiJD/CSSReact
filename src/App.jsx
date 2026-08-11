import "./App.css";
// import Perfil from "./modulo1/EjercicioA";
import EjercicioB from "./modulo1/EjercicioB";
import EjercicioC from "./modulo1/EjercicioC";

function App() {
const productos = [
    {id: 1, nombre: "Dell Alienware M15", precio: 2108, descripcion: "Laptop gamer de alta gama con procesador Intel Core i7, tarjeta gráfica NVIDIA GeForce RTX 3070 y pantalla de 15.6 pulgadas.", imagen: "https://www.acomputerservice.com.pe/3195-large_default/notebook-gaming-dell-alienware-m15-r7-156-qhd-240hz-i7-12700h-23ghz-32gb-1tb-ssd-nvidia-geforce-rtx-3070ti-8gb-gddr6.jpg"},
    {id: 2, nombre: "MacBook Pro 16", precio: 2500, descripcion: "Laptop de alto rendimiento con procesador Apple M1 Pro, pantalla Retina de 16 pulgadas y batería de larga duración.", imagen: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202110?wid=904&hei=840&fmt=jpeg&qlt=80&.v=1632788574000"},
    {id: 3, nombre: "HP Spectre x360", precio: 1800, descripcion: "Laptop convertible con pantalla táctil de 13.3 pulgadas, procesador Intel Core i7 y diseño elegante.", imagen: "https://arteus.pe/cdn/shop/files/A14MTLA_ABM.jpg?v=1752237953&width=1080"},
    {id: 4, nombre: "Lenovo ThinkPad X1 Carbon", precio: 2200, descripcion: "Laptop ultraligera con pantalla de 14 pulgadas, procesador Intel Core i7 y teclado resistente a derrames.", imagen: "https://arteus.pe/cdn/shop/files/21KD000XLM.jpg?v=1739822520"},
    {id: 5, nombre: "Asus ROG Zephyrus G14", precio: 1900, descripcion: "Laptop gamer compacta con pantalla de 14 pulgadas, procesador AMD Ryzen 9 y tarjeta gráfica NVIDIA GeForce RTX 3060.", imagen: "https://dlcdnwebimgs.asus.com/gain/CF86CDD5-4070-4B54-979E-2C3AB90ED553"},
  ];
  
  return (
    <main>
      {/* <Perfil /> */}
      <EjercicioC>
        {productos.map((p => <EjercicioB key={p.id} nombre={p.nombre} precio={p.precio} descripcion={p.descripcion} imagen={p.imagen} />))}
      </EjercicioC>
    </main>
  );
}

export default App;
