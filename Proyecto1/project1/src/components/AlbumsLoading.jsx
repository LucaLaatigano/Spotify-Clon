import styles from "../styles/AlbumsLoading.module.css"

function Albums({ artist }){ 
    const albums = [
        {src: "src", name: "DATA"},
        {src: "src1", name: "Cosas que no te dije"},
        {src: "src2", name: "PRIMERA MUSA"},
        {src: "src3", name: "ETA (RMX)"},
        {src: "src4", name: "Yo"},
        {src: "src5", name: "Primer Dia de Clases"},
        {src: "src5", name: "MICRODOSIS"},
        {src: "src5", name: "channel ORANGE"},
    ];
    return(
            <div className={styles.wrrapper}>
                {albums.map((albumSong, index)=>{
                    return(
                        <div key={index} className={artist ? styles.album : styles.artist} >
                            <img src={albumSong.src} alt={albumSong.src} className={styles.image} />
                            <h3 className={styles.name}>
                                {albumSong.name}
                            </h3>
                        </div>
                    )
                })}
            </div>
        );
}

export default Albums;