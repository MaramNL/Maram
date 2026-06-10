import { Link } from "react-router-dom";

export default function Menu(){
    return(
        <>
        <nav>
            <Link to="/">Liste de taches </Link>
             |
            <Link to="ajouter"> Ajouter une tache</Link>
          <hr></hr>
        </nav>
        
        </>
    )
}