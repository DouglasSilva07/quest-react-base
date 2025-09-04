const ButtonAlert = ({ label, children }) => {
    return (
        <button onClick={() => alert("A label desse botão é " + label)}>{children}</button>
    )
}

export default ButtonAlert;