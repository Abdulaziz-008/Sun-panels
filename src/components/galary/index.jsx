import { useEffect, useState } from "react";
import styles from "./style.module.css";

import img1 from '/src/assets/img1.jpg'
import img2 from '/src/assets/img2.jpg'
import img3 from '/src/assets/img3.jpg'
import img4 from '/src/assets/img4.jpg'
import img5 from '/src/assets/img5.jpg'
import img6 from '/src/assets/img6.jpg'
import img7 from '/src/assets/img7.jpg'
import img8 from '/src/assets/img8.jpg'
import img9 from '/src/assets/img9.jpg'
import img10 from '/src/assets/img10.jpg'
import img11 from '/src/assets/img11.jpg'
import img12 from '/src/assets/img12.jpg'



const SLIDE_TIME = 4000; // 4 sekund

function Photos() {
  const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
  ];

  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Slide almashishi
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
      setProgress(0);
    }, SLIDE_TIME);

    return () => clearInterval(slideInterval);
  }, []);

  // Progress bar animatsiyasi
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 1));
    }, SLIDE_TIME / 100);

    return () => clearInterval(progressInterval);
  }, [index]);

  return (
    <div className={styles.background}>
        <div className={styles.container}
      style={{ backgroundImage: `url(${images[index]})` }}>

      <div className={styles.photos}>
        <h1>Power Your Future with Solar Energy</h1>
        <p>Reliable and sustainable solar solutions for homes and businesses</p>
        <button>Get Started</button>
      </div>
    
    

      {/* DOTS */}
      <div className={styles.dots}>
        {images.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${
              i === index ? styles.activeDot : ""
            }`}
            onClick={() => {
              setIndex(i);
              setProgress(0);
            }}
          />
        ))}
      </div>

      {/* PROGRESS BAR */}
      <div className={styles.progressWrapper}>
        <div
          className={styles.progressBar}
          style={{ width: `${progress}%` }}
        />
      </div>
      </div>
    </div>
  );
}

export default Photos;
