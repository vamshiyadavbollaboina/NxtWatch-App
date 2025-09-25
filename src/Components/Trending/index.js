import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import MenuBar from '../MenuBar'
import Header from '../Header'
import TrendingVideoItemDetails from '../TrendingVideoItemDetails'
import ThemeContext from '../../context/ThemeContext'
import {
  VideoPageContainer,
  VideoContainer,
  Body,
  LoaderContainer,
  FailureViewContainer,
  FailureViewImage,
  RetryButton,
  HeadingContainer,
  Heading,
  TrendingIcon,
  VideoDetailsContainer,
  FailureViewText,
  ParaE1,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videoList: [],
  }

  componentDidMount() {
    this.getVideodetails()
  }

  getVideodetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/trending`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(item => ({
        id: item.id,
        title: item.title,
        thumbnailUrl: item.thumbnail_url,
        channel: {
          name: item.channel.name,
          profileImageUrl: item.channel.profile_image_url,
        },
        viewCount: item.view_count,
        publishedAt: item.published_at,
      }))

      this.setState({
        videoList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  rendersucessview = () => {
    const {videoList} = this.state
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <VideoPageContainer
              data-testid="trending"
              $isDarkTheme={isDarkTheme}
            >
              <Header />
              <Body>
                <MenuBar />
                <VideoContainer>
                  <HeadingContainer $isDarkTheme={isDarkTheme}>
                    <TrendingIcon $isDarkTheme={isDarkTheme} />
                    <Heading $isDarkTheme={isDarkTheme}>Trending</Heading>
                  </HeadingContainer>
                  <VideoDetailsContainer>
                    {videoList.map(each => (
                      <TrendingVideoItemDetails key={each.id} details={each} />
                    ))}
                  </VideoDetailsContainer>
                </VideoContainer>
              </Body>
            </VideoPageContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
    </LoaderContainer>
  )

  renderFailureView = () => (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const imgurl = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'

        return (
          <FailureViewContainer $isDarkTheme={isDarkTheme}>
            <FailureViewImage src={imgurl} alt="failure view" />
            <FailureViewText $isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong.
            </FailureViewText>
            <ParaE1>
              We are having some trouble completing your request.Please try
              again.
            </ParaE1>
            <RetryButton type="button" onClick={this.getvideodetails}>
              Retry
            </RetryButton>
          </FailureViewContainer>
        )
      }}
    </ThemeContext.Consumer>
  )

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.rendersucessview()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }
}

export default Trending
