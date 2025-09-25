import styled from 'styled-components'

export const VideoPageContainer = styled.div`
  margin: 0px;
  background-color: ${props => (props.$isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  display: flex;
  flex-direction: column;
`

export const VideoContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 20px;
`

export const Body = styled.div`
  margin: 0px;
  background-color: #black;
  display: flex;
  flex-direction: row;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
`
export const FailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  text-align: center;
`

export const FailureViewImage = styled.img`
  width: 250px;
  margin-bottom: 20px;
`

export const RetryButton = styled.button`
  padding: 10px 20px;
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  margin-top: 10px;
`

export const IconButton = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: transparent;
  border: none;
  cursor: pointer;
  margin-left: ${props => props.ml || '0px'};
  color: ${props => {
    if (props.typeName === 'like') {
      if (props.isLiked) return '#2563eb'
      if (props.isUnLiked) return '#64748b'
    } else if (props.typeName === 'dislike') {
      if (props.isUnLiked) return '#2563eb'
      if (props.isLiked) return '#64748b'
    } else if (props.isSaved) {
      return '#2563eb'
    }
    return props.$isDarkTheme ? '#ffffff' : '#0f0f0f'
  }};
  font-family: 'Roboto';
`

export const VideoTitle = styled.p`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
`

export const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 1220px;
  padding-right: 10px;
`

export const ViewsDetailsContainer = styled.div`
  display: flex;
  flex-direction: row;
`

export const Views = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  margin-top: 5px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
`

export const IconsContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 260px;
  padding: 0px;
  margin-right: 10px;
`

export const ChannelContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const ChannelName = styled.p`
  font-family: 'Roboto';
  margin-bottom: 4px;
  padding-bottom: 0px;
  margin-top: 0px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
`

export const SubScriberCount = styled.p`
  font-family: 'Roboto';
  font-size: 13px;
  margin-top: 0px;
  padding-top: 0px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
`

export const ChannelProfileImage = styled.img`
  height: 50px;
  margin-right: 10px;
`

export const VideoDescription = styled.p`
  font-family: 'Roboto';
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
  padding-right: 15px;
`

export const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: row;
`
