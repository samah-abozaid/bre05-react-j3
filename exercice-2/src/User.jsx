//Votre User va avoir un state qui contient son status pour dire s'il est connecté ou non

import {useState} from 'react';
//1- créer le composant user 
function User(){
    //2- créer le statue connect ou pas 
    const[isConnected , setIsConnected] = useState(false);  //Par défaut, le status est false
      //3- créer un fonction pour le bouton: 
      // Le bouton doit permettre de passer le status de connecté à déconnecté et inversement
      
      const switchButton = ()=>{
          if(isConnected===true){
              setIsConnected (false);
          }else{
              setIsConnected(true);
          }
      }
      
      //4-  afficher message en lign => isConnected treu et l'inverse 
      let message;
      if(isConnected ===true){
          message ="En lign";
      }else{
          message="Hors Line"
      }
      
      //5- creer le tetxt de bouton:
      let buttonText;
     if (isConnected === true) {
       buttonText = "Se déconnecter";
     } else {
        buttonText = "Se connecter";
      }
      
      return (
  <article>
  <h2>Mari Doucet</h2>
    <p>{message}</p>
    <button onClick={switchButton}>{buttonText}</button>
  </article>
 );
}

export default User;
