import "./Card.css/"

function Card({image, pseudo, email, description, taches}){
    return <article className="card">
        <img src={image} alt="avatar utilisateur" />
        <h2>{pseudo}</h2>
        <h3>{email}</h3>
        <h4>{description}</h4>
        <p>{taches}</p>
    </article>
}

export default Card