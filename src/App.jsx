import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Like from './components/Like'

const USERS = [
  {
    image : "https://picsum.photos/200/200",
    pseudo : "Yoann Depriester",
    email : "yoyo@gmail.fr",
    description : "Le meilleur formateur au monde !",
    sexe : "homme"
  },
  {
    image : "https://picsum.photos/200/200",
    pseudo : "Mathieu Mithridate",
    email : "matmit@gmail.fr",
    description : "Le Maître Jedi de Symfony !",
    sexe : "femme"
  },
  {
    image : "https://picsum.photos/200/200",
    pseudo : "Jeff Pech",
    email : "jefferson@gmail.fr",
    description : "Le Dompteur de Vue.js !",
    sexe : "non-binaire"
  }
]

//------------COMPOSANT APP---------------------------
function App() {
//----------------------------------------------------

//---------------UseState------------------------
const [search, setSearch]=useState("")
//-----------------------------------------------

const USERS_LIST = USERS.filter((element) => {
  if (!element.pseudo.toLowerCase().includes(search.toLowerCase())) {
    return false
  } else {
    return true
  }
})
  return (
    <>
      {USERS.length > 0 ? <h1>Liste des utilisateurs</h1> : <h1>Aucun utilisateur à afficher</h1>}
      {USERS.length > 0 && <p>Il y a {USERS.length} utilisateurs inscrits</p>}
      <input type="text" onChange={(event) => setSearch(event.target.value)}/>
      {USERS_LIST.map((user,index)=>{
      return <Card key={index} user={user} />
      })}

    </>
  )
}


export default App