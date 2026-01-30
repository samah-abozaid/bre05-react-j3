import React, { useState } from "react";
//1- creer le composante user==> par react

function User() {
    
    // 2- le staute de un user ==> par state[etat intail , nouvel etat]
  const [isConnected, setIsConnected] = useState(false);  // status par default 
  
  // 3- créer un fonction pour controler l'evenment ==> bouton 
  const toggleStatus = () => {
    if (isConnected === true) {
      setIsConnected(false);
    } else {
      setIsConnected(true);
    }
  };
   // 4- creer un  messge 
  let message;
  if (isConnected === true) {
    message = "En ligne";
  } else {
    message = "Hors ligne";
  }
  //5- le text de bouton  (Le bouton doit permettre de passer le statut de connecté à déconnecté et inversement 
  let buttonText;
  if (isConnected === true) {
    buttonText = "Se déconnecter";
  } else {
    buttonText = "Se connecter";
  }
  //6- return avec le partie html
  return (
    <div>
      <p>{message}</p>
      <button onClick={toggleStatus}>{buttonText}</button>
    </div>
  );
}

export default User;
