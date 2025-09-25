import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import {
  List,
  VideoThumbnailImage,
  VideoTitle,
  Container,
  ChannelName,
  View,
} from './styledComponents'

const TrendingVideoItemDetails = props => {
  const {details} = props
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = details
  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        return (
          <Link to={`videos/${id}`}>
            <List>
              <VideoThumbnailImage src={thumbnailUrl} alt="video thumbnail" />
              <Container>
                <VideoTitle $isDarkTheme={isDarkTheme}>{title}</VideoTitle>
                <ChannelName $isDarkTheme={isDarkTheme}>
                  {channel.name}
                </ChannelName>
                <View $isDarkTheme={isDarkTheme}>
                  {viewCount}views .{publishedAt}
                </View>
              </Container>
            </List>
          </Link>
        )
      }}
    </ThemeContext.Consumer>
  )
}
export default TrendingVideoItemDetails
