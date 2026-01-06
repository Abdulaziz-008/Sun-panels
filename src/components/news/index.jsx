import styles from './style.module.css'
import news1Img from '/src/assets/news1Img.png'
import news2Img from '/src/assets/news2Img.png'



function News(){
    return(
        <>
        
            <div className={styles.container}>

                <div className={styles.newsTitle}>
                    <h1>News</h1>
                </div>

                <div className={styles.newsCards}>

                    <div className={styles.news1card}>
                        <div className={styles.news1Img}>
                            <img src={news1Img} alt="" />
                        </div>
                        <h1>Latest Solar News</h1>
                        <p>03.12.2025</p>
                    </div>

                    <div className={styles.news2card}>
                        <div className={styles.news2Img}>
                            <img src={news2Img} alt="" />
                        </div>
                        <p>01.12.2025</p>
                    </div>
                </div>

                <div className={styles.newsBtn}>
                    <button>See all</button>
                </div>

            </div>
        </>
    )
}
export default News