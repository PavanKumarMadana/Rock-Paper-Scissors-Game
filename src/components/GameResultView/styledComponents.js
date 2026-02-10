import styled from 'styled-components'

export const ResultContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`

export const ChoicesContainer = styled.div`
  display: flex;
  justify-content: space-around;
  width: 80%;
  margin-bottom: 30px;
`

export const ChoiceItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ChoiceLabel = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: bold;
`

export const ChoiceImage = styled.img`
  width: 150px;
`

export const ResultStatusContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ResultText = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 30px;
  font-weight: bold;
`

export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  font-family: 'Bree Serif';
  border: none;
  border-radius: 10px;
  padding: 12px 30px;
  cursor: pointer;
`
