import styles from "./style.module.css";
import mainLogo from "/src/assets/mainLogo.png";

function Navigation() {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.headerComment}>
          <p>The site is being updated</p>
        </div>

        <div className={styles.navigation}>
          <div className={styles.mainLogo}>
            <img src={mainLogo} alt="" />
          </div>

          <div className={styles.uls}>
            <ul>
              <li>About</li>
              <li>Services</li>
              <li>Projects</li>
              <li>News</li>
              <button>Contacts</button>
              <li>EN</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
export default Navigation;
