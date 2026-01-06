import styles from './style.module.css'
import workImg from '/src/assets/workImg.png'


function Work(){
    return(
        <>
        <div className={styles.background}>
            <div className={styles.container}>

                <div className={styles.workCard}>
                    <h1>Work with us</h1>
                    <p>Join our innovative and collaborative team! We are always looking for talented individuals ready to make a difference. Upload resume and start your journey with us.</p>
                    <button>Upload your resume</button>
                </div>

                <div className={styles.workImg}>
                    <div className={styles.workPhoto}>
                        <img src={workImg} alt="" />
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default Work