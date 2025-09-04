import { useState } from 'react'
import styles from "../styles/App.module.css"
import Nav from './Navegation';
import Playlists from './PlaylistListened';
function App() {
    return(
        <div className={styles.main}>
            <div className={styles.nav}>
                <Nav />
            </div>
            <div className={styles.playlists}>
                <Playlists />
            </div>
            <div className={styles.worldPlayList}>

            </div>
            <div className={styles.footer}>

            </div>
        </div>
    )
}

export default App;
