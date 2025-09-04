import { useState } from "react";
import logo from "../data/spoti.jpg"
import user from "../data/user.jpg"
import styles from "../styles/Navegation.module.css"


function Nav(){
    return(
        <>
        <div>
            <div className={styles.wrrapper}>
            <img src={logo} alt="spotify logo from my app" className={styles.logoo} />
            <input type="text" placeholder="Buscar"/>
            <div>
                <img src={user} alt="user logo from spotify" className={styles.usera} />
            </div>
            </div>
        </div>
        </>
    );
}
export default Nav;