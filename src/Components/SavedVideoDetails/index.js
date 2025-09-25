import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import {
  List,
  VideoThumbnailImage,
  VideoTitle,
  Container,
  ChannelName,
  View,
  SaveButton,
} from './styledComponents'

const SavedVideoDetails = ({details}) => {
  const {
    id,
    title,
    thumbnailUrl,
    channel = {},
    viewCount,
    publishedAt,
  } = details
  const channelName = channel.name || 'Unknown Channel'

  return (
    <ThemeContext.Consumer>
      {({isDarkTheme, addSavedVideos, savedVideoList}) => {
        const isSaved = savedVideoList.some(v => v.id === id)

        return (
          <List>
            <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
              <VideoThumbnailImage src={thumbnailUrl} alt="video thumbnail" />
            </Link>
            <Container>
              <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
                <VideoTitle $isDarkTheme={isDarkTheme}>{title}</VideoTitle>
              </Link>
              <ChannelName $isDarkTheme={isDarkTheme}>
                {channelName}
              </ChannelName>
              <View $isDarkTheme={isDarkTheme}>
                {viewCount} views • {publishedAt}
              </View>
              <SaveButton
                $isDarkTheme={isDarkTheme}
                onClick={() => addSavedVideos(details)}
              >
                {isSaved && 'remove'}
              </SaveButton>
            </Container>
          </List>
        )
      }}
    </ThemeContext.Consumer>
  )
}

export default SavedVideoDetails
