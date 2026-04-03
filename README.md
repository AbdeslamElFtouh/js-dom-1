OBIETTIVO

1) Inserire in pagina HTML l'immagine di una lampadina spenta e un bottone 'ACCENDI' ;
2) Quando clickiamo il bottone 'ACCENDI' la luce deve accendersi e la scritta  sul bottone deve 
   mostrare 'SPEGNI' ;
3) Quando clickiamo nuovamente il bottone ('SPEGNI') la luce deve spegnersi e la scritta  sul 
   bottone deve mostrare 'ACCENDI' ;

PASSAGGI
* creare il file HTML inserendo l'img della luce spenta e un bottone (ACCENDI/SPEGNI);
* creare il file JS e tramite il metodo .querySelector selezionare l'immagine e il bottone e 
  salvarle dentro delle variabili;
* creare la funzione di gestione dell'evento in cui inseriamo un'istruzione condizionale 
  (sfruttando il metodo .includes):
    - se la lampadina è spenta, allora verrà accesa tramite il cambio di sorgente del mio 
      elemento e la scritta del bottone sarà modificata in 'SPEGNI' (tramite textContent);
    - se la lampadina è accesa, verrà invece spenta e la scritta del bottone sarà modificata nuovamente in 'ACCENDI' ;
* infine scriviamo la riga di codice per mettersi in ascolto dell'evento 'click' usando il    
  metodo .addEventListner