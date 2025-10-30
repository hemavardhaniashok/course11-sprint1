import  NoteCard  from "./NoteCard";
import styles from "./NoteList.module.css"
export default function NoteList({ds})
{
  
  
  return(
        
       <div className={styles.gh}>
        {ds.map((fn)=>(  
          <NoteCard dss={fn}  /> )
        )}
         
    </div>
  );
}