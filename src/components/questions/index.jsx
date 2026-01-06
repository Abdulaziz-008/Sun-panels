import styles from './style.module.css'



function Questions(){
    return(
        <>
        <div className={styles.container}>
            <div className={styles.signLeft}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className={styles.icon} viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
                </svg>
            </div>
            
            <div className={styles.scrollTitle}>
                <h1 className={styles.movingText}>Have Questions?    Have Questions?  </h1>
                <h1 className={styles.movingText}>Have Questions?    Have Questions?  </h1>
            </div>
        </div>
        </>
    )
}
export default Questions