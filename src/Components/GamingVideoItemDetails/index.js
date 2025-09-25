import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import {List, VideoThumbnailImage, VideoTitle, View} from './styledComponents'

const GamingVideoItemDetails = props => {
  const {details} = props
  const {id, title, thumbnailUrl, viewCount} = details
  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        return (
          <Link to={`videos/${id}`}>
            <List>
              <VideoThumbnailImage src={thumbnailUrl} alt="video thumbnail" />
              <VideoTitle $isDarkTheme={isDarkTheme}>{title}</VideoTitle>
              <View $isDarkTheme={isDarkTheme}>
                {viewCount} Watching Worldwide
              </View>
            </List>
          </Link>
        )
      }}
    </ThemeContext.Consumer>
  )
}
export default GamingVideoItemDetails
