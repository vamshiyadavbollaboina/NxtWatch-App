import styled from 'styled-components'

export const List = styled.li`
  padding: 0px;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: flex-start;
  margin-bottom: 20px;
`
export const VideoThumbnailImage = styled.img`
  height: 150px;
  width: 270px;
  padding: 0px;
  margin-left: 10px;
`

export const VideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 15px;
  color: ${props => (props.$isDarkTheme ? ' #ffff' : '#000000')};
`

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding-left: 10px;
`
export const ChannelName = styled.p`
  font-size: 12px;
  margin-top: 0px;
  font-family: 'Roboto';
  color: ${props => (props.$isDarkTheme ? '#94a3b8' : ' #000000')};
`

export const View = styled.p`
  font-size: 12px;
  margin-top: 0px;
  font-family: 'Roboto';
  color: ${props => (props.$isDarkTheme ? '#94a3b8' : ' #000000')};
`
