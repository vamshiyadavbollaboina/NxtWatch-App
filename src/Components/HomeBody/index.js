import {Component} from 'react'
import {IoMdClose} from 'react-icons/io'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {
  HomeBodyContainer,
  AdContainer,
  WebSiteLogo,
  Content,
  PurchaseButton,
  WebSiteLogoContainer,
  ExitButton,
  SearchContainer,
  SearchButton,
  SearchIcon,
  SearchInput,
  LoaderContainer,
  VideosContainer,
  FailureViewContainer,
  FailureViewImage,
  FailureViewText,
  RetryButton,
  ParaE1,
  NoSearchResultFoundContainer,
  NoSearchResultFoundImg,
  NoSearchHeading,
  NoSearchDescription,
} from './styledComponents'
import VideoCard from '../VideoCard'
import ThemeContext from '../../context/ThemeContext'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class HomeBody extends Component {
  state = {
    adexist: true,
    userInput: '',
    apiStatus: apiStatusConstants.initial,
    videosList: [],
  }

  componentDidMount() {
    this.getvideodetails()
  }

  getvideodetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {userInput} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/all?search=${userInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channelName: video.channel.name,
        channelProfileImageUrl: video.channel.profile_image_url,
        viewCount: video.view_count,
        publishedAt: video.published_at,
      }))

      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  deletead = () => {
    this.setState({adexist: false})
  }

  onChangeInput = event => {
    this.setState({userInput: event.target.value})
  }

  onClickbutton = () => {
    this.getvideodetails()
  }

  onKeyDown = event => {
    if (event.key === 'Enter') {
      this.getvideodetails()
    }
  }

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  noSearchResultFound = () => (
    <NoSearchResultFoundContainer>
      <NoSearchResultFoundImg
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <NoSearchHeading>No Search Results Found</NoSearchHeading>
      <NoSearchDescription>
        Try different key words or remove search filter
      </NoSearchDescription>
      <RetryButton type="button" onClick={this.getvideodetails}>
        Retry
      </RetryButton>
    </NoSearchResultFoundContainer>
  )

  rendersucessview = () => {
    const {videosList} = this.state
    if (videosList.length === 0) {
      return this.noSearchResultFound()
    }
    return (
      <VideosContainer>
        {videosList.map(each => (
          <VideoCard key={each.id} details={each} />
        ))}
      </VideosContainer>
    )
  }

  renderFailureView = () => (
    <ThemeContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        const imgurl = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <FailureViewContainer $isDarkTheme={isDarkTheme}>
            <FailureViewImage src={imgurl} alt="failure view" />
            <FailureViewText $isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong.
            </FailureViewText>
            <ParaE1>
              We are having some trouble completing your request. Please try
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

  viewscreen = () => {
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

  render() {
    const {adexist, userInput} = this.state
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <HomeBodyContainer $isDarkTheme={isDarkTheme}>
              {adexist && (
                <AdContainer data-testid="banner">
                  <WebSiteLogoContainer>
                    <WebSiteLogo
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                      alt="nxt watch logo"
                    />
                    <ExitButton
                      data-testid="close"
                      type="button"
                      onClick={this.deletead}
                    >
                      <IoMdClose />
                    </ExitButton>
                  </WebSiteLogoContainer>
                  <Content>
                    Buy Nxt Watch Premium prepaid plans with UPI
                  </Content>
                  <PurchaseButton type="button">GET IT NOW</PurchaseButton>
                </AdContainer>
              )}
              <SearchContainer $isDarkTheme={isDarkTheme}>
                <SearchInput
                  type="search"
                  $isDarkTheme={isDarkTheme}
                  placeholder="Search"
                  value={userInput}
                  onChange={this.onChangeInput}
                  onKeyDown={this.onKeyDown}
                />
                <SearchButton
                  type="button"
                  $isDarkTheme={isDarkTheme}
                  onClick={this.onClickbutton}
                  data-testid="searchButton"
                >
                  <SearchIcon $isDarkTheme={isDarkTheme} />
                </SearchButton>
              </SearchContainer>
              {this.viewscreen({$isDarkTheme: isDarkTheme})}
            </HomeBodyContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default HomeBody
