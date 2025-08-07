import { useState, useEffect } from "react";
import axios from "axios";


export function ListeRecettes()
{
    const [data, setData] = useState([])
    const [like, setLike] = useState([])

    useEffect(() => {
        const fetchData = async() => {
        const res = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=s');

        setData(res.data.meals )
    }
    fetchData()

    }, [])
    return(
        <>
        <p> {data.length}</p>
        {
            data.map(
                repas => <div key={repas.idMeal}>
                    <h3>{repas.strMeal}</h3>
                    <img src={repas.strMealThumb} alt={repas.strMeal} width="200" />
                    <p>Catégorie: {repas.strCategory}</p>
                    <p>Origine: {repas.strArea}</p>
                    
                </div>
                
            )
        }
        
        </>
    )
}