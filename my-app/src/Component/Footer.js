import styles from "./Footer.module.css"
export default function Footer()
{
    return(
      
      <footer>
        
        <div className={styles.fpart}>&copy; 2024 Keep-Note. All right reserved</div>
          <div className={styles.fnest}>
            <a href="https://facebook.com">
            <i class="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://twitter.com">
            <i class="fa-brands fa-linkedin"></i>
            </a>
          </div>
  
      </footer>
    );
}