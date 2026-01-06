import styles from "./style.module.css";
import card1Img from '/src/assets/card1Img.png'
import card2Img from '/src/assets/card2Img.png'
import card3Img from '/src/assets/card3Img.png'
import card4Img from '/src/assets/card4Img.png'


const cards = [
  {
    id: 1,
    image: "card1Img.png",
    title: "Residential Solar Panels",
    text: "Efficient and reliable solar panel installations for homes, designed to maximize energy savings and sustainability.",
  },
  {
    id: 2,  
    image: "card1Img.png",
    title: "Residential Solar Panels",
    text: "Efficient and reliable solar panel installations for homes, designed to maximize energy savings and sustainability.",
  },
  {
    id: 3,
    image: "card1Img.png",
    title: "Residential Solar Panels",
    text: "Efficient and reliable solar panel installations for homes, designed to maximize energy savings and sustainability.",
  },
  {
    id: 4,
    image: "card1Img.png",
    title: "Residential Solar Panels",
    text: "Efficient and reliable solar panel installations for homes, designed to maximize energy savings and sustainability.",
  },
];

function Projects() {
  return (
    <>
      <div className={styles.background}>
        <div className={styles.container}>
          <div className={styles.projectsTitle}>
            <h1>Projects</h1>
          </div>

          <div className={styles.cards}>
            <div className={styles.cardsTop}>
              {/* {cards.map((card) => (
                <div className={styles.card1st} key={card.id}>
                  <div className={styles.card1stImg}>
                    <img src={card.image} alt="" />
                    <div className={styles.topTitle}>
                      <p>Ongoing</p>
                    </div>
                  </div>
                  <div className={styles.card1stComment}>
                    <h1>{card.title}</h1>
                    <p>{card.text}</p>
                    <button>Learn more</button>
                  </div>
                </div>
              ))} */}
              <div className={styles.card1st}>
                <div className={styles.card1stImg}>
                  <img src={card1Img} alt="" />
                  <div className={styles.topTitle}>
                    <p>Ongoing</p>
                  </div>
                </div>

                <div className={styles.card1stComment}>
                  <h1>Residential Solar Panels</h1>
                  <p>
                    Efficient and reliable solar panel installations for homes,
                    designed to maximize energy savings and sustainability.
                  </p>
                  <button>Learn more</button>
                </div>
              </div>

              <div className={styles.card2nd}>
                <div className={styles.card2ndImg}>
                  <img src={card2Img} alt="" />
                  <div className={styles.topTitle}>
                    <p>Ongoing</p>
                  </div>
                </div>
                <div className={styles.card2ndComment}>
                  <h1>Commercial Solar Projects</h1>
                  <p>
                    Tailored solar energy solutions for businesses, reducing
                    operational costs and overall carbon footprint.
                  </p>
                  <button>Learn more</button>
                </div>
              </div>
            </div>

            <div className={styles.cardsBottom}>
              <div className={styles.card3rd}>
                <div className={styles.card3rdImg}>
                  <img src={card3Img} alt="" />
                  <div className={styles.topTitle}>
                    <p>Ongoing</p>
                  </div>
                </div>
                <div className={styles.card3rdComment}>
                  <h1>Industrial Solar Systems</h1>
                  <p>
                    Large-scale solar panel installations for industrial
                    facilities, ensuring high performance and long-term
                    durability.
                  </p>
                  <button>Learn more</button>
                </div>
              </div>

              <div className={styles.card4th}>
                <div className={styles.card4thImg}>
                  <img src={card4Img} alt="" />
                  <div className={styles.topTitle}>
                    <p>Ongoing</p>
                  </div>
                </div>
                <div className={styles.card4thComment}>
                  <h1>Maintenance & Support</h1>
                  <p>
                    Comprehensive maintenance services to keep your solar panels
                    efficient and operating at peak performance.
                  </p>
                  <button>Learn more</button>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.projectBtn}>
            <button>All projects</button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Projects;
