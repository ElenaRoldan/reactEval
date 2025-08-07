import { useState, useEffect } from "react";
import axios from "axios";

export function Todo(){
    
    const [listeTache, setListeTaches ] = useState([])
    const [newTache, setNewTache] = useState('')

    const ajouter = () => {
        if(newTache){
            setListeTaches([...listeTache, {
                id: Date.now(), 
                texte: newTache, 
                fini: false
            }])
            setNewTache('')
        }
    }

    return(
        <>
        <h1 style={{textAlign: 'center', marginTop: '55px'}}>To do liste</h1>
        <div style={{background: "red", width: '30%', margin: 'auto'}}>
            <div>
                <input value={newTache} onChange={(e) => setNewTache(e.target.value)}  />
                Tache ? --> {newTache}
                <button onClick={ajouter} >
                    AJOUTER TODO
                </button>
                <div>
                    <ul>
                      {
                        listeTache.map((tache, index)=> 
                        <li key={tache.id}>{tache.texte}</li>                        )
                      }
                    </ul>
                </div>
            </div>
        </div>
        </>
    )
}