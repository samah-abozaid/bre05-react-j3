import {useState} from 'react'
 //1- créer le composante ToastMessage:
 
 
 function ToastMessage(){
     
  const [toastMessage, setToastMessage] = useState({
    message: "Ceci est le texte de mon message",
    isRead: false
  });

  const dismiss = () => {
    let newState = Object.assign({}, toastMessage, {
      message: "",
      isRead: true
    });
    setToastMessage(newState);
  };

  // Si le message est vide, on ne l'affiche plus
  if (toastMessage.message === "") return null;

     return(
         
         <article className="toastMessage">
    <p>
        {toastMessage.message}
    </p>
    <button onClick={dismiss}>X</button>
</article>
         )
 }
 
 export default ToastMessage;