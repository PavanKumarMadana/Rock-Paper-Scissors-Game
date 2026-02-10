import {
  ResultContainer,
  ChoicesContainer,
  ChoiceItem,
  ChoiceLabel,
  ChoiceImage,
  ResultStatusContainer,
  ResultText,
  PlayAgainButton,
} from './styledComponents'

const GameResultView = props => {
  const {userChoice, opponentChoice, resultMessage, onPlayAgain} = props
  return (
    <ResultContainer>
      <ChoicesContainer>
        <ChoiceItem>
          <ChoiceLabel>YOU</ChoiceLabel>
          <ChoiceImage src={userChoice.imageUrl} alt="your choice" />
        </ChoiceItem>
        <ChoiceItem>
          <ChoiceLabel>OPPONENT</ChoiceLabel>
          <ChoiceImage src={opponentChoice.imageUrl} alt="opponent choice" />
        </ChoiceItem>
      </ChoicesContainer>
      <ResultStatusContainer>
        <ResultText>{resultMessage}</ResultText>
        <PlayAgainButton type="button" onClick={onPlayAgain}>
          PLAY AGAIN
        </PlayAgainButton>
      </ResultStatusContainer>
    </ResultContainer>
  )
}

export default GameResultView
