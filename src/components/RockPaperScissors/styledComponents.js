import styled from 'styled-components'

export const MainContainer = styled.div`
  background-color: #223a5f;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 30px;
`

export const ScoreContainer = styled.div`
  border: 2px solid #ffffff;
  border-radius: 10px;
  width: 80%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
`

export const ScoreNameContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const ScoreName = styled.h1`
  color: #ffffff;
  font-family: 'Bree Serif';
  font-size: 20px;
  font-weight: 500;
  margin: 0;
  width: 50px;
`

export const ScoreBoard = styled.div`
  background-color: #ffffff;
  border-radius: 10px;
  width: 120px;
  height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const ScoreHeading = styled.p`
  color: #223a5f;
  font-family: 'Bree Serif';
  font-size: 20px;
  margin: 0;
`

export const ScoreValue = styled.p`
  color: #223a5f;
  font-family: 'Roboto';
  font-size: 40px;
  font-weight: bold;
  margin: 0;
`

export const ItemsContainer = styled.div`
  width: 400px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`

export const ItemButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  width: 150px;
  margin: 20px;
`

export const ItemImage = styled.img`
  width: 150px;
`

export const RulesButton = styled.button`
  align-self: flex-end;
  background-color: #ffffff;
  color: #223a5f;
  font-family: 'Bree Serif';
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  cursor: pointer;
`

export const PopupContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  width: 100%;
`

export const CloseButton = styled.button`
  background-color: #e4e7eb;
  border: none;
  cursor: pointer;
  padding: 5px;
  margin-bottom: 10px;
`

export const RulesImage = styled.img`
  width: 100%;
  max-width: 600px;
`
