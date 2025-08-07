import { useState } from 'react';


export function Jeu()
{
    const [joueur1, setJoueur1] = useState('')
    const [joueur2, setJoueur2] = useState("")
    const [cases, setCases] = useState(['','','','','','','','','']) 
    const [tour, setTour] = useState('x')
    const [gagnant, setGagnant] = useState('')
    
    const cliquerBtn = (index) => {
        if (cases[index] !== '' || gagnant!== '')  {
            return;
        }

        const casesJeu = [...cases]
        casesJeu[index] = tour
        setCases(casesJeu)

        const joueurGagnant = verifierGagnant(casesJeu)

        if(joueurGagnant){
            setGagnant(joueurGagnant)
        }else{
            if(tour === "x"){
                setTour('O')
            }else{
                setTour('x')
            }

        }

    }
    
    const recommencer = () => {
        setCases(['', '', '', '', '', '', '', '', '']);
        setTour('x');
        setGagnant('')
    };

    const verifierGagnant = (newCases) => {
        const lignesGagnantes = [
            [0, 1, 2], 
            [3, 4, 5],  
            [6, 7, 8], 
            [0, 3, 6], 
            [1, 4, 7], 
            [2, 5, 8], 
            [0, 4, 8], 
            [2, 4, 6]  
        ];

    for (let ligne of lignesGagnantes) {
      const [a, b, c] = ligne;
      if (newCases[a] && newCases[a] === newCases[b] && newCases[a] === newCases[c]) {
        return newCases[a]; 
      }
    }
    return ''; 
  };

    return (
        <>

        <h1>Jeu</h1> 
        <div>
            Nom des joueurs 
        </div>
        <span>Joueur 1</span>
        <input value={joueur1} onChange={(e) => setJoueur1(e.target.value)} />

        <span>Joueur 2</span>
        <input value={joueur2} onChange={(e) => setJoueur2(e.target.value)} />
        <p>Joueur 1 : {joueur1}</p>
        <p>Joueur 2 : {joueur2}</p>
        {
            gagnant ? 
            <p style={{fontSize: '24px', color: 'green', fontWeight: 'bold'}}>
                🎉 {gagnant} a gagné !
            </p> 
            : 
            <p>Tour de : {tour}</p>
        }
         <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2px',
            width: '300px',
            margin:'auto'
        }}> 
            {cases.map((item, index) => 
            <button onClick={() => cliquerBtn(index)} key={index} style={{ width: '100px', height: '100px' }}>
                {item}
            </button>
            )}
        </div>
        <button style={{ width: '200px', padding: '10px', margin: '50px auto', borderRadius: '5px' }} onClick={() => recommencer()}>
            REJOUER
        </button>
        </>
    )
}