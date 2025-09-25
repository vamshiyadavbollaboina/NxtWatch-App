import styled from 'styled-components'

export const ListE1 = styled.li`
  width: 250px;
`

export const ImageE1 = styled.img`
  width: 250px;
  margin-right: 10px;
  padding: 0px;
`

export const VideoDetailsContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 0px;
  margin-top: 0px;
  padding-top: 0px;
`
export const ChannelProfile = styled.img`
  height: 40px;
  margin-top: 20px;
  margin-top: 10px;
`

export const VideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
`

export const Videodescription = styled.div`
  display: flex;
  flex-direction: column;
`
export const ChannelName = styled.p`
  margin: 0px;
  font-family: 'Roboto';
  color: #475569;
  font-size: 13px;
`

export const VideoView = styled.p`
  margin-top: 5px;
  font-family: 'Roboto';
  color: #475569;
  font-size: 13px;
`
