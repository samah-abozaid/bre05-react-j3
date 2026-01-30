import { useState } from "react";
//1- créer le composant avec le data  
function User({ data }) {
    
// 2- declarer un  user dans un state 
  const [user, setUser] = useState(data);
  
  //3 - function pour changer le state
  const connecter = () => {
    let newState = Object.assign({}, user, {
      loggedIn: !user.loggedIn
    });

    setUser(newState);
  };
 // 4- afficher les message et boutton 
  let message;
  let boutonText;

  if (user.loggedIn === true) {
    message = "En Ligne";
    boutonText = "Déconnexion";
  } else {
    message = "Hors Ligne";
    boutonText = "Connexion";
  }

  return (
    <article>
      <h2>{user.firstName} {user.lastName}</h2>
      <p>{message}</p>
      <button onClick={connecter}>{boutonText}</button>
    </article>
  );
}

export default User;
