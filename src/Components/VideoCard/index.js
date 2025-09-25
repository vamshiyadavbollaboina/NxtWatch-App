import {Link} from 'react-router-dom'
import {
  ListE1,
  ImageE1,
  VideoDetailsContainer,
  ChannelProfile,
  VideoTitle,
  Videodescription,
  ChannelName,
  VideoView,
} from './styledComponents'
import ThemeContext from '../../context/ThemeContext'

const VideoCard = props => {
  const {details} = props
  const {
    id,
    title,
    thumbnailUrl,
    channelName,
    channelProfileImageUrl,
    viewCount,
    publishedAt,
  } = details

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        return (
          <Link to={`videos/${id}`}>
            <ListE1>
              <ImageE1 src={thumbnailUrl} alt="video thumbnail" />
              <VideoDetailsContainer>
                <ChannelProfile
                  src={channelProfileImageUrl}
                  alt="channel logo"
                />
                <Videodescription>
                  <VideoTitle $isDarkTheme={isDarkTheme}>{title}</VideoTitle>
                  <ChannelName>{channelName}</ChannelName>
                  <VideoView>
                    {viewCount} views • {publishedAt}
                  </VideoView>
                </Videodescription>
              </VideoDetailsContainer>
            </ListE1>
          </Link>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default VideoCard
