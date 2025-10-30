 import styles from "./NoteCard.module.css";
 export default function NoteCard({dss})
{
  return(
    
        <div className={styles.hj}  style={{
         backgroundColor:
           dss.status === "completed" ? "lightseagreen" : "lightgoldenrodyellow"}}>
      
         <h3>{dss.title}</h3>
         <p>{dss.content}</p>
         <p><i class="fa-solid fa-pen-to-square"></i>  <i class="fa-solid fa-trash"></i></p>
       </div>
  );
}