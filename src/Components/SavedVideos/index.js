import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import MenuBar from '../MenuBar'
import Header from '../Header'
import SavedVideoDetails from '../SavedVideoDetails'
import ThemeContext from '../../context/ThemeContext'
import {
  VideoPageContainer,
  VideoContainer,
  Body,
  HeadingContainer,
  Heading,
  TrendingIcon,
  VideoDetailsContainer,
  FailureViewContainer,
  FailureViewImage,
  FailureViewText,
  ParaE1,
  Container,
} from './styledComponents'

class SavedVideos extends Component {
  noVideos = isDarkTheme => (
    <FailureViewContainer $isDarkTheme={isDarkTheme}>
      <FailureViewImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
      />
      <FailureViewText as="h1" $isDarkTheme={isDarkTheme}>
        No saved videos found
      </FailureViewText>
      <ParaE1>
        You can save your videos while watching them by clicking a button
      </ParaE1>
    </FailureViewContainer>
  )

  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme, savedVideoList} = value
          const isEmpty = savedVideoList.length === 0
          const jwtToken = Cookies.get('jwt_token')

          if (!jwtToken) {
            return <Redirect to="/login" />
          }

          return (
            <VideoPageContainer
              data-testid="savedVideos"
              $isDarkTheme={isDarkTheme}
            >
              <Header />
              <Body>
                <MenuBar />
                <VideoContainer>
                  <HeadingContainer $isDarkTheme={isDarkTheme}>
                    <TrendingIcon $isDarkTheme={isDarkTheme} />
                    <Heading $isDarkTheme={isDarkTheme}>Saved Videos</Heading>
                  </HeadingContainer>

                  {isEmpty ? (
                    this.noVideos(isDarkTheme)
                  ) : (
                    <VideoDetailsContainer>
                      <Container $isDarkTheme={isDarkTheme}>
                        {savedVideoList.map(each => (
                          <li key={each.id}>
                            <SavedVideoDetails details={each} />
                          </li>
                        ))}
                      </Container>
                    </VideoDetailsContainer>
                  )}
                </VideoContainer>
              </Body>
            </VideoPageContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default SavedVideos
