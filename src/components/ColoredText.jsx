const ColoredText = ({text, color}) =>{
    return (
        <div style={{color: color, textTransform: 'uppercase'}} >
            <p>{text}</p>
        </div>
    )
}

export default ColoredText;