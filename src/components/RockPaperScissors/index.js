import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import GameResultView from '../GameResultView'
import {
  MainContainer,
  ScoreContainer,
  ScoreNameContainer,
  ScoreName,
  ScoreBoard,
  ScoreHeading,
  ScoreValue,
  ItemsContainer,
  ItemButton,
  ItemImage,
  RulesButton,
  PopupContainer,
  CloseButton,
  RulesImage,
} from './styledComponents'

class RockPaperScissors extends Component {
  state = {
    score: 0,
    isPlaying: true,
    userChoice: {},
    opponentChoice: {},
    resultMessage: '',
  }

  getResults = (user, opponent) => {
    if (user.id === 'ROCK') {
      if (opponent.id === 'SCISSORS') return 'YOU WON'
      if (opponent.id === 'PAPER') return 'YOU LOSE'
    } else if (user.id === 'PAPER') {
      if (opponent.id === 'ROCK') return 'YOU WON'
      if (opponent.id === 'SCISSORS') return 'YOU LOSE'
    } else if (user.id === 'SCISSORS') {
      if (opponent.id === 'PAPER') return 'YOU WON'
      if (opponent.id === 'ROCK') return 'YOU LOSE'
    }
    return 'IT IS DRAW'
  }

  onPlayGame = userChoice => {
    const {choicesList} = this.props
    const opponentChoice =
      choicesList[Math.floor(Math.random() * choicesList.length)]
    const resultMessage = this.getResults(userChoice, opponentChoice)

    this.setState(prevState => {
      let updatedScore = prevState.score
      if (resultMessage === 'YOU WON') {
        updatedScore = prevState.score + 1
      } else if (resultMessage === 'YOU LOSE') {
        updatedScore = prevState.score - 1
      }
      return {
        isPlaying: false,
        userChoice,
        opponentChoice,
        resultMessage,
        score: updatedScore,
      }
    })
  }

  onPlayAgain = () => this.setState({isPlaying: true})

  render() {
    const {score} = this.state
    const {isPlaying} = this.state
    const {userChoice} = this.state
    const {opponentChoice} = this.state
    const {resultMessage} = this.state
    const {choicesList} = this.props

    return (
      <MainContainer>
        <ScoreContainer>
          <ScoreNameContainer>
            <ScoreName>ROCK PAPER SCISSORS</ScoreName>
          </ScoreNameContainer>
          <ScoreBoard>
            <ScoreHeading>Score</ScoreHeading>
            <ScoreValue>{score}</ScoreValue>
          </ScoreBoard>
        </ScoreContainer>
        {isPlaying ? (
          <ItemsContainer>
            <ItemButton
              type="button"
              data-testid="rockButton"
              onClick={() => this.onPlayGame(choicesList[0])}
            >
              <ItemImage
                src={choicesList[0].imageUrl}
                alt={choicesList[0].id}
              />
            </ItemButton>
            <ItemButton
              type="button"
              data-testid="scissorsButton"
              onClick={() => this.onPlayGame(choicesList[1])}
            >
              <ItemImage
                src={choicesList[1].imageUrl}
                alt={choicesList[1].id}
              />
            </ItemButton>
            <ItemButton
              type="button"
              data-testid="paperButton"
              onClick={() => this.onPlayGame(choicesList[2])}
            >
              <ItemImage
                src={choicesList[2].imageUrl}
                alt={choicesList[2].id}
              />
            </ItemButton>
          </ItemsContainer>
        ) : (
          <GameResultView
            userChoice={userChoice}
            opponentChoice={opponentChoice}
            resultMessage={resultMessage}
            onPlayAgain={this.onPlayAgain}
          />
        )}
        <PopupContainer>
          <Popup modal trigger={<RulesButton type="button">RULES</RulesButton>}>
            {close => (
              <>
                <CloseButton type="button" onClick={() => close()}>
                  <RiCloseLine />
                </CloseButton>
                <RulesImage
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </>
            )}
          </Popup>
        </PopupContainer>
      </MainContainer>
    )
  }
}

export default RockPaperScissors
