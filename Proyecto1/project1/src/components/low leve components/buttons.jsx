

function Buttons({ content, onClick }) {
    return(
        <button onClick={onClick}>
            {content}
        </button>
    )
}

export default Buttons;