const Boton2 = () => {
    return(
        <div
            onClick={(e) => {
                e.preventDefault();
                console.info('Click en el boton2.');
            }}
        >
            boton2
        </div>
    )
   
};
export default Boton2;