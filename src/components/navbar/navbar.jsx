import styles from "./navbar.module.css"


export default function NavBar(){
    return (
        <nav className={styles.navBar}>
            <h1>My Resume Maker</h1>
            <button className={styles.makeBtn}>+ Make Resume</button>
        </nav>
    )
}