import styles from "./Header.module.css"
export default function Header({children})
{
  return(
    <div className={styles.card} >
          KeepNote 
     {children}
    </div>
  );
}