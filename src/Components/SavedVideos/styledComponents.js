import styled from 'styled-components'
import {RiMenuAddLine} from 'react-icons/ri'

export const VideoPageContainer = styled.div`
  margin: 0px;
  background-color: ${props => (props.$isDarkTheme ? '#0f0f0f' : ' #f9f9f9')};
  display: flex;
  flex-direction: column;
`

export const VideoContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const Body = styled.div`
  margin: 0px;
  background-color: #black;
  display: flex;
  flex-direction: row;
`
export const HeadingContainer = styled.div`
  display: flex;
  flex-direction: row;
  height: 60px;
  width: 1220px;
  background-color: ${props => (props.$isDarkTheme ? '#231f20' : '#ffffff')};
  padding: 5px;
  margin: 0px;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#231f20')};
  padding: 5px;
  margin: 0px;
`

export const TrendingIcon = styled(RiMenuAddLine)`
  color: #ff0000;
  margin-left: 20px;
  background-color: ${props => (props.$isDarkTheme ? '#000000' : ' #cccccc')};
  border-radius: 30px;
  height: 40px;
  width: 40px;
  padding: 10px;
  margin-top: 5px;
  margin-right: 15px;
`

export const VideoDetailsContainer = styled.ul`
  display: flex;
  flex-direction: column;
  list-style-type: None;
  padding: 0px;
  padding: 20px;
  margin: 0px;
`

export const FailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  height: 92vh;
  width: 79vw;
  background-color: ${props => (props.$isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
`

export const FailureViewImage = styled.img`
  width: 250px;
  margin-bottom: 20px;
`

export const FailureViewText = styled.h1`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
  margin-bottom: 15px;
`

export const ParaE1 = styled.p`
  font-family: 'Roboto';
  color: #475569;
`

export const Container = styled.div`
  background-color: ${props => (props.$isDarkTheme ? '#0f0f0f' : ' #f9f9f9')};
  display: flex;
  flex-direction: column;
`
