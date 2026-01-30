import {useState} from 'react'

//1- cree le composante ReadMe :
function ReadMore(){
   
  //2- declar un state pour le article  avec le header et body:
  
  const [article, setArticle] =useState({header:"Le titre de l'article" 
  , corps:" Le corps de l'article" , isOpen: false}); 
//2- function pour ouvrire et fermer 
  const toggleOpen = () => {

  let newState;

  if (article.isOpen === true) {
    newState = Object.assign({}, article, {
      isOpen: false
    });
  } else {
    newState = Object.assign({}, article, {
      isOpen: true
    });
  }

  setArticle(newState);
};
  //3- afficher le titre just dans is open is false 
  
  
  if(article.isOpen ===true){
      return( 
      <article>
         <header>
         <h2>
            {article.header}
        </h2>
       </header>
      <section>
        {article.corps}
      </section>
      <button onClick={toggleOpen}>Voir moins</button>
        </article>)
     
  }else{
      return(
           <article>
         <header>
         <h2>
            {article.header}
        </h2>
       </header>
        <footer>
       		<button onClick={toggleOpen}>Voir plus</button>
	</footer>
    </article>
    )
     
  }
        
}

export default ReadMore