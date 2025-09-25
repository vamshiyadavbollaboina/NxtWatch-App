import styled from 'styled-components'

export const HomePageContainer = styled.div`
  margin: 0px;
  background-color: ${props => (props.$isDarkTheme ? '#181818' : '#f9f9f9')};
  display: flex;
  flex-direction: column;
`

export const Body = styled.div`
  margin: 0px;
  display: flex;
  flex-direction: row;
`
