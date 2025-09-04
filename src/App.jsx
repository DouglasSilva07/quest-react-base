import './App.css'
import ButtonAlert from './components/Button'
import ColoredText from './components/ColoredText'

function App() {

  return (
    <>
     <ColoredText text="quest react base!" color="green"/>
        <ColoredText text="olá mundo!" color="blue" />
      <ColoredText text="sport campeão de 87" color="red" />

      <ButtonAlert label="<insira a label aqui via JS>">Clique em mim </ButtonAlert>
    </>
  )
}

export default App;
