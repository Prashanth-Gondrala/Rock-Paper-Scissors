import styled from 'styled-components'

export const AppContainer = styled.div`
  display: flex;
  justify-content: center;
  background-color: #223a5f;
  min-height: 100vh;
  padding: 24px;
`
export const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 90%;
  max-width: 900px;
`
export const NameAndScoreContainer = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  border: 2px solid #ffffff;
  border-radius: 15px;
  @media screen and (min-width: 768px) {
    padding: 24px 32px 24px 32px;
  }
`
export const NameHeading = styled.h1`
  font-family: Bree Serif;
  font-size: 25px;
  font-weight: 500;
  color: #ffffff;
  line-height: 1.5;
  margin-top: 0px;
  margin-bottom: 0px;
  @media screen and (min-width: 768px) {
    font-size: 35px;
  }
`
export const ScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 15px;
  @media screen and (min-width: 768px) {
    padding: 24px 64px 24px 64px;
  }
`
export const ScoreHeading = styled.p`
  font-family: Bree Serif;
  font-size: 25px;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 0px;
  margin-bottom: 0px;
  @media screen and (min-width: 768px) {
    font-size: 35px;
  }
`
export const GameScore = styled.p`
  font-family: Roboto;
  font-size: 35px;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 0px;
  margin-bottom: 0px;
  @media screen and (min-width: 768px) {
    font-size: 45px;
  }
`
export const ChoiceButtonsCointainer = styled.div`
  display: flex;
  justify-content: center;
  align-self: center;
  flex-wrap: wrap;
  width: 350px;
  padding-top: 32px;
  @media screen and (min-width: 768px) {
    width: 400px;
  }
`

export const ButtonItem = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
`

export const ButtonImg = styled.img`
  height: 120px;
  width: 120px;
  @media screen and (min-width: 768px) {
    height: 170px;
    width: 170px;
  }
`
export const PopupContainer = styled.div`
  background-color: #ffffff;
  padding: 20px;
`

export const PopupButton = styled.button`
  padding: 8px 16px 8px 16px;
  border: none;
  border-radius: 8px;
  background-color: #ffffff;
  color: #223a5f;
  font-family: Bree Serif;
  cursor: pointer;
  outline: none;
  align-self: flex-end;
`

export const PopupImg = styled.img`
  width: 450px;
  height: 400px;
  margin: 20px;
  @media screen and (min-width: 992px) {
    height: 500px;
    width: 550px;
  }
`
export const CloseIconImage = styled.div`
  display: flex;
  justify-content: flex-end;
  cursor: pointer;
`
export const ResultContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  width: 100%;
`
export const PlayerChoicesContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`
export const EachChoiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const PlayerBy = styled.p`
  font-size: 25px;
  font-family: Roboto;
  font-weight: 500;
  line-height: 1.5;
  color: #ffffff;
`
export const ResultChoiceImg = styled.img`
  height: 120px;
  width: 120px;
  @media screen and (min-width: 768px) {
    height: 170px;
    width: 170px;
  }
`
export const ResultText = styled.p`
  font-family: Roboto;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.5;
  color: #ffffff;
`
export const PlayAgainButton = styled.button`
  padding: 8px 16px 8px 16px;
  font-family: Bree Serif;
  font-size: 14px;
  background-color: #ffffff;
  color: #223a5f;
  cursor: pointer;
  outline: none;
  border: none;
  border-radius: 8px;
`
