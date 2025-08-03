import {Component} from 'react'
import {MdClose} from 'react-icons/md'

import Popup from 'reactjs-popup'

import {
  AppContainer,
  GameContainer,
  NameAndScoreContainer,
  NameHeading,
  ScoreContainer,
  ScoreHeading,
  GameScore,
  ChoiceButtonsCointainer,
  ButtonItem,
  ButtonImg,
  PopupContainer,
  CloseIconImage,
  PopupButton,
  PopupImg,
  ResultContainer,
  PlayerChoicesContainer,
  EachChoiceContainer,
  PlayerBy,
  ResultChoiceImg,
  ResultText,
  PlayAgainButton,
} from './styledComponents'

class Game extends Component {
  state = {
    gameScore: 0,
    isGameOver: false,
    yourChoice: '',
    opponentChoice: '',
    resultText: '',
  }

  renderGame = () => {
    const {choicesList} = this.props
    const checkResult = event => {
      const opponentChoice = choicesList[Math.floor(Math.random() * 3)].id
      const yourChoice = event.target.id

      if (yourChoice === opponentChoice) {
        this.setState({
          yourChoice,
          opponentChoice,
          isGameOver: true,
          resultText: 'IT IS DRAW',
        })
      } else if (
        (yourChoice === 'ROCK' && opponentChoice === 'SCISSORS') ||
        (yourChoice === 'SCISSORS' && opponentChoice === 'PAPER') ||
        (yourChoice === 'PAPER' && opponentChoice === 'ROCK')
      ) {
        this.setState(prevState => ({
          isGameOver: true,
          resultText: 'YOU WON',
          yourChoice,
          opponentChoice,
          gameScore: prevState.gameScore + 1,
        }))
      } else {
        this.setState(prevState => ({
          isGameOver: true,
          resultText: 'YOU LOSE',
          yourChoice,
          opponentChoice,
          gameScore: prevState.gameScore - 1,
        }))
      }
    }
    return choicesList.map(eachChoice => (
      <ButtonItem
        key={eachChoice.id}
        data-testid={`${eachChoice.id.toLowerCase()}Button`}
        onClick={checkResult}
        id={eachChoice.id}
      >
        <ButtonImg
          src={eachChoice.imageUrl}
          alt={eachChoice.id}
          value={eachChoice.id}
          id={eachChoice.id}
        />
      </ButtonItem>
    ))
  }

  renderResult = () => {
    const {choicesList} = this.props
    const {yourChoice, opponentChoice, resultText} = this.state

    const yourChoiceItem = choicesList.filter(item => item.id === yourChoice)
    const opponentChoiceItem = choicesList.filter(
      item => item.id === opponentChoice,
    )
    const playAgain = () => {
      this.setState({isGameOver: false})
    }
    return (
      <ResultContainer>
        <PlayerChoicesContainer>
          <EachChoiceContainer>
            <PlayerBy>YOU</PlayerBy>
            <ResultChoiceImg
              src={yourChoiceItem[0].imageUrl}
              alt="your choice"
            />
          </EachChoiceContainer>
          <EachChoiceContainer>
            <PlayerBy>OPPONENT</PlayerBy>
            <ResultChoiceImg
              src={opponentChoiceItem[0].imageUrl}
              alt="opponent choice"
            />
          </EachChoiceContainer>
        </PlayerChoicesContainer>
        <ResultText>{resultText}</ResultText>
        <PlayAgainButton type="button" onClick={playAgain}>
          play Again
        </PlayAgainButton>
      </ResultContainer>
    )
  }

  render() {
    const {gameScore, isGameOver} = this.state
    return (
      <AppContainer>
        <GameContainer>
          <NameAndScoreContainer>
            <NameHeading>
              Rock <br /> Paper <br /> Scissors
            </NameHeading>
            <ScoreContainer>
              <ScoreHeading>Score</ScoreHeading>
              <GameScore>{gameScore}</GameScore>
            </ScoreContainer>
          </NameAndScoreContainer>
          <ChoiceButtonsCointainer>
            {isGameOver ? this.renderResult() : this.renderGame()}
          </ChoiceButtonsCointainer>
          <Popup modal trigger={<PopupButton type="button">Rules</PopupButton>}>
            {close => (
              <>
                <PopupContainer>
                  <CloseIconImage>
                    <MdClose onClick={() => close()} />
                  </CloseIconImage>
                  <PopupImg
                    src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                    alt="rules"
                  />
                </PopupContainer>
              </>
            )}
          </Popup>
        </GameContainer>
      </AppContainer>
    )
  }
}

export default Game
