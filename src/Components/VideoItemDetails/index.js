import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineLike} from 'react-icons/ai'
import {MdPlaylistAdd} from 'react-icons/md'
import {BiDislike} from 'react-icons/bi'
import ReactPlayer from 'react-player'
import MenuBar from '../MenuBar'
import Header from '../Header'
import ThemeContext from '../../context/ThemeContext'
import {
  VideoPageContainer,
  VideoContainer,
  Body,
  LoaderContainer,
  FailureViewContainer,
  FailureViewImage,
  RetryButton,
  VideoTitle,
  ViewsDetailsContainer,
  Views,
  Container,
  IconsContainer,
  ChannelContainer,
  ChannelName,
  SubScriberCount,
  ChannelProfileImage,
  VideoDescription,
  DescriptionContainer,
  IconButton,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videoDetails: {},
    isLiked: false,
    isUnLiked: false,
    isSaved: false,
  }

  componentDidMount() {
    this.getVideodetails()
  }

  getVideodetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const video = data.video_details
      const updatedData = {
        id: video.id,
        title: video.title,
        videoUrl: video.video_url,
        thumbnailUrl: video.thumbnail_url,
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
          subscriberCount: video.channel.subscriber_count,
        },
        viewCount: video.view_count,
        publishedAt: video.published_at,
        description: video.description,
      }

      this.setState({
        videoDetails: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  OnClickLike = () => {
    this.setState(prev => ({
      isLiked: !prev.isLiked,
      isUnLiked: false,
    }))
  }

  OnClickUnLike = () => {
    this.setState(prev => ({
      isUnLiked: !prev.isUnLiked,
      isLiked: false,
    }))
  }

  OnClickSave = addSavedVideos => {
    const {videoDetails} = this.state
    this.setState(
      prev => ({isSaved: !prev.isSaved}),
      () => addSavedVideos(videoDetails),
    )
  }

  rendersucessview = () => {
    const {videoDetails, isLiked, isUnLiked} = this.state
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme, addSavedVideos, savedVideoList} = value
          const {
            id,
            title,
            videoUrl,
            channel,
            viewCount,
            publishedAt,
            description,
          } = videoDetails
          const isSaved = savedVideoList.some(video => video.id === id)
          const {name, profileImageUrl, subscriberCount} = channel

          return (
            <VideoPageContainer
              data-testid="videoItemDetails"
              $isDarkTheme={isDarkTheme}
            >
              <Header />
              <Body>
                <MenuBar />
                <VideoContainer>
                  <ReactPlayer
                    url={videoUrl}
                    controls
                    width="1180px"
                    height="450px"
                  />
                  <VideoTitle>{title}</VideoTitle>

                  <Container>
                    <ViewsDetailsContainer>
                      <Views $isDarkTheme={isDarkTheme}>
                        {viewCount} views • {publishedAt}
                      </Views>
                    </ViewsDetailsContainer>

                    <IconsContainer>
                      <IconButton
                        type="button"
                        typeName="like"
                        isLiked={isLiked}
                        isUnLiked={isUnLiked}
                        $isDarkTheme={isDarkTheme}
                        onClick={this.OnClickLike}
                      >
                        <AiOutlineLike size={22} />
                        Like
                      </IconButton>

                      <IconButton
                        type="button"
                        typeName="dislike"
                        isLiked={isLiked}
                        isUnLiked={isUnLiked}
                        $isDarkTheme={isDarkTheme}
                        ml="10px"
                        onClick={this.OnClickUnLike}
                      >
                        <BiDislike size={20} />
                        Dislike
                      </IconButton>

                      <IconButton
                        type="button"
                        active={isSaved}
                        $isDarkTheme={isDarkTheme}
                        ml="12px"
                        onClick={() => this.OnClickSave(addSavedVideos)}
                      >
                        <MdPlaylistAdd size={24} />
                        {isSaved ? 'Saved' : 'Save'}
                      </IconButton>
                    </IconsContainer>
                  </Container>

                  <DescriptionContainer>
                    <ChannelProfileImage
                      src={profileImageUrl}
                      alt="channel logo"
                    />
                    <ChannelContainer>
                      <ChannelName $isDarkTheme={isDarkTheme}>
                        {name}
                      </ChannelName>
                      <SubScriberCount $isDarkTheme={isDarkTheme}>
                        {subscriberCount} subscribers
                      </SubScriberCount>
                      <VideoDescription $isDarkTheme={isDarkTheme}>
                        {description}
                      </VideoDescription>
                    </ChannelContainer>
                  </DescriptionContainer>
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
    <FailureViewContainer>
      <FailureViewImage
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again.</p>
      <RetryButton type="button" onClick={this.getVideodetails}>
        Retry
      </RetryButton>
    </FailureViewContainer>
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

export default VideoItemDetails
