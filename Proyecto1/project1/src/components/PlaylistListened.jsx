import styles from "../styles/PlaylistListened.module.css"



function Playlists(){
    const albums = [
        {src: "src", name: "DATA"},
        {src: "src1", name: "Cosas que no te dije"},
        {src: "src2", name: "PRIMERA MUSA"},
        {src: "src3", name: "ETX (RMX)"},
        {src: "src4", name: "Yo"},
        {src: "src5", name: "Primer Dia de Clases"},
        {src: "src5", name: "MICRODOSIS"},
        {src: "src5", name: "channel ORANGE"},
    ];



    return(
        <div className={styles.wrraper}>
            {albums.map((album, index)=>{
                return(
                    <div key={index} className={styles.album} >
                        <img src={album.src} alt={album.src} className={styles.image} />
                        <h3 className={styles.name}>
                            {album.name}
                        </h3>
                    </div>
                )
            })}
        </div>
    );
}
export default Playlists;