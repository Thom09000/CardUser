import './Card.css'
import Like from './Like'


//-------------------COMPOSANT CARD-------------------------
function Card({user}){
//----------------------------------------------------------

    function handleMouseOver(event){
        event.target.classList.add("border")
    }

    function handleMouseLeave(event){
        event.target.classList.remove("border")
    }

    return <article className={"card "+user.sexe} onMouseOver={event => handleMouseOver(event)} onMouseLeave={event => handleMouseLeave(event)}>
        <img src={user.image} alt="avatar utilisateur" onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()} />
        <h2 onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.pseudo}</h2>
        <h3 onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.email}</h3>
        <p onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.description}</p>
        <Like /> 
    </article>
}

export default Card