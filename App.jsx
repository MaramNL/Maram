import { useState,createContext } from 'react'

import './App.css'
import Menu from './menu'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

const tachesContext=createContext();

function App() {
  const [taches,setTaches]=useState([]);

  function ajouterTache(tache){
    setTaches([...taches,tache]);
  }

  function supprimerTache(index){
    if(confirm("supprimer tache?")){
      taches.splice(index,1);
      setTaches([...taches]);
    }
  }

  function changerEtat(index){
    taches[index].Etat= !taches[index].Etat;
    setTaches([...taches]);
  }

  return (
    <>
    <tachesContext.Provider value={[taches,ajouterTache,supprimerTache,changerEtat]}>
     <BrowserRouter>
     <Menu/>
     <Routes>
      <Route path="/" element={<Taches/>}/>
      <Route path="/ajouter" element={<Taches/>}/>
      <Route path="/details/:id" element={<Taches/>}/>
     </Routes>
     </BrowserRouter>
     </tachesContext.Provider>
    </>
  )
}

export default App
