import { useState } from 'react'
import styles from "../styles/App.module.css"
import Nav from './Navegation';
import Playlists from './PlaylistListened';
import Albums from './AlbumsLoading';
import Footer from './Footer.';
import Hud from './HudLayout';
function App() {
    const bolean = true;
    const boleanFalse = true;
    return(
        <div className={styles.main}>
            <div className={styles.nav}>
                <Nav />
            </div>
            <div className={styles.playlists}>
                <Playlists />
            </div>
            <div className={styles.worldPlayList}>
                <Albums artist={boleanFalse}/>
                <Albums artist={bolean}/>
                <Albums artist={boleanFalse}/>
            </div>
            <div className={styles.footer}>
                <Footer />
            </div>
            <Hud />
        </div>
    )
}

export default App;
