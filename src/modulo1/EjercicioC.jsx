import "./EjercicioC.css";

// CREAR UN COMPONENTE LAYOUT PARA UNA APLICACION

const EjercicioC = ({ children }) => {
    return (
        <>
            <header>
                <h1 className="app_name">Mi Aplicación</h1>
                <nav >
                    <a href="#">Inicio</a>
                    <a href="#">Productos</a>
                    <a href="#">Contacto</a>
                    <a href="#">Login</a>
                </nav>
            </header>
            <div className="body">
                {children}
            </div>
        </>
    )
}

export default EjercicioC;
