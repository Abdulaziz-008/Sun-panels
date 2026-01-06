import styles from "./style.module.css";
import aboutMainImg from '/src/assets/aboutMainImg.png'

function About() {
  return (
    <>
      <div className={styles.background}>
        <div className={styles.container}>
          <div className={styles.aboutTitle}>
            <h1>About Solar Solutions</h1>

            <div className={styles.aboutBtns}>
              <button>About</button>
              <button>Structure</button>
              <button>Partners</button>
              <button>Licenses and certificates</button>
            </div>
          </div>

          <div className={styles.aboutServices}>
            <div className={styles.aboutMainImg}>
              <img src={aboutMainImg} alt="" />
              <div className={styles.textOverlay}>
                <h1>Services &gt;</h1>
              </div>
            </div>

            <div className={styles.servicesTitles}>
              <div className={styles.clean}>
                <h1>Clean Solar Energy</h1>
                <p>
                  Eco-friendly and renewable energy solutions using modern solar
                  panel systems.
                </p>
              </div>

              <div className={styles.cost}>
                <h1>Cost-Effective Systems</h1>
                <p>
                  Reduce electricity costs with efficient and long-lasting solar
                  panel installations.
                </p>
              </div>

              <div className={styles.smart}>
                <h1>Smart Installation</h1>
                <p>
                  Professional design and installation tailored to your home or
                  business needs.
                </p>
              </div>

              <div className={styles.reliable}>
                <h1>Reliable Performance</h1>
                <p>
                  Stable energy production with high-quality panels and
                  inverters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default About;
