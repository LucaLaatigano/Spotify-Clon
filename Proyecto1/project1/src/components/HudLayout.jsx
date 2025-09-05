import styles from "../styles/HudLayout.module.css"
import { FaPlay, FaPause, FaStop, FaStepForward, FaStepBackward, FaVolumeUp, FaVolumeMute, FaRandom, FaRedo }
from 'react-icons/fa';
import Buttons from "./low leve components/buttons";
import { useState } from "react";

function Hud() {

    const [value, setValue] = useState(false)

    const clicked = () => {
        setValue(!value)
    }
    return(
        <div className={styles.wrapper}>
            <button className={styles.changing}>
                <FaStepBackward />
            </button>
            <button onClick={clicked} className={styles.listening}> 
                {value ? <FaPlay/> : <FaPause/>}
            </button>
            <button className={styles.changing}>
                <FaStepForward />
            </button>
        </div>
    )
}

export default Hud;