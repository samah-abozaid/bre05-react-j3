import {useState} from 'react'


// 1- creer le composante user:

function User(){
    
   //2- declare le nom et prenom et l'etat dans un state 
   const [user, setUser] = useState({ firstName: "Mari", lastName: "Doucet", isConnected:false });
   

   //2- function pour lechanger statue ==> objet user 
   const Connect = () => {
  
    let newState = Object.assign({}, user, {
      isConnected: !user.isConnected
    });

    setUser(newState);
  };
   //4- créer le message: (en lign ou hors lign):
   //5- affiche letext de button si en lign==> deconnecte hore line==> connecter
   let message;
    let textButton;
   if(user.isConnected ===true){
       message="En Lign";
       textButton="Déconnecter";
   }else{
       message="Hors-lign";
       textButton="Connecter";
   }
   
   
 return(
     <article>
    <h2>{user.firstName} {user.lastName}</h2>
    <p>{message}</p>
    <button  onClick={Connect}>{textButton}</button>
</article>

     )

}

export default User