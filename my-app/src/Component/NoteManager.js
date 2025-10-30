import styles from "./NoteManager.module.css"
import  NoteList  from "./NoteList";
export default function NoteManager({notess})
{
  return(
    <div>
      <h2>Checklist Chronicles:Conquering Task One Tick at a Time</h2>
      <NoteList  ds={notess}/>
    </div>
  );
}