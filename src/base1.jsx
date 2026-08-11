function Boton({texto, children}){
    function handleClick(e){
        e.preventDefault();
        console.info('Click en el boton.');
    }
    return(
        <div 
            // className="inline-block p-2 text-lg m-3 bg-amber-500" // Tailwind.
            className="boton"
            onClick={handleClick}
        >
            {children?children: texto}
        </div>
    );
}
export default Boton;
