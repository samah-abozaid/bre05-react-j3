import {useState} from 'react'

//1- créer le composant list:

function List(){
    
    //2- utliser le state pour definir le tableau:
  const [fruits, setFruits] = useState(["banane", "orange", "pomme", "citron", "mangue"]);  
    //3- créer un fonction pour supprimer le dernier fruit dans le tableau:
   const RemoveFruit = () => {
    if (fruits.length > 0) {
      const newFruits = fruits.slice(0, fruits.length - 1);
      setFruits(newFruits);
    }
   }

    return(
        <div>
        <ul>
        {
          fruits.map ((fruit , i)=>(<li key ={i}> {fruit}</li>) )
        }
        </ul>
        <button onClick={RemoveFruit}>Supprimer</button>
        </div>
        )
   
}
export default List 