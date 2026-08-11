import "./EjercicioA.css";

// Crear un componente Perfil que muestre nombre, profesión, ciudad y una imagen.

const Perfil = ({
  nombre = "Alan Walker",
  profesion = "DJ Noruego",
  ciudad = "Northampton, Reino Unido",
  imagen = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHuaqOA95g2awYbB4Ga8DPgv4h3rzpQCRJuR2VA-JMtA&s",
}) => {
  return (
    <div className="perfil">
      <div className="perfil__marco">
        <img
          src={imagen}
          alt={`Foto de perfil de ${nombre}`}
          className="perfil__imagen"
        />
      </div>

      <h2 className="perfil__nombre">{nombre}</h2>
      <p className="perfil__profesion">{profesion}</p>
      <p className="perfil__ciudad">{ciudad}</p>
    </div>
  );
};

export default Perfil;
