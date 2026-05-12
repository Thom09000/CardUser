import './Like.css'
import { useState } from "react"

//---------------COMPOSANT LIKE------------------
function Like () {
//------------------UseState-----------------------------
    const [nombre, setNombre]= useState(777);
//-----------------------------------------------

function handleClick(event) {
    event.target.classList.toggle("like");

    if (event.target.classList.contains("like")) {
        setNombre(nombre+1);
    } else if (nombre>0) {
        setNombre(nombre-1);
    }
}
//-----------------------------------

    return (
        <section>
            <div className="like" onClick={ event => handleClick(event) }>
            nombre de likes : {nombre}
            </div>
        </section>

    );

}


export default Like