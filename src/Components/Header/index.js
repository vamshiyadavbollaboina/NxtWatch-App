import {withRouter, Link} from 'react-router-dom'
import {BsMoon, BsBrightnessHigh} from 'react-icons/bs'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import ThemeContext from '../../context/ThemeContext'
import {
  HeaderContainer,
  WebsiteImage,
  HeaderIconsContainer,
  IconButton,
  ProfileImage,
  LogoutButton,
  LogoutPopUp,
  LogoutHeading,
  ButtonE1,
  ButtonContainer,
} from './styledComponents'

const Header = props => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, changeTheme} = value

      const onChangeTheme = () => {
        changeTheme()
      }

      const onClickLogout = () => {
        Cookies.remove('jwt_token')
        const {history} = props
        history.replace('/login')
      }

      return (
        <HeaderContainer Theme={isDarkTheme}>
          <Link to="/">
            <WebsiteImage
              src={
                !isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
              }
              alt="website logo"
            />
          </Link>
          <HeaderIconsContainer>
            <IconButton
              data-testid="theme"
              onClick={onChangeTheme}
              Theme={isDarkTheme}
            >
              {isDarkTheme ? (
                <BsMoon size={27} />
              ) : (
                <BsBrightnessHigh size={27} />
              )}
            </IconButton>

            <ProfileImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />
            <Popup
              modal
              trigger={
                <LogoutButton type="button" Theme={isDarkTheme}>
                  Logout
                </LogoutButton>
              }
            >
              {close => (
                <>
                  <LogoutPopUp>
                    <LogoutHeading>
                      Are you sure, you want to logout
                    </LogoutHeading>
                    <ButtonContainer>
                      <ButtonE1 type="button" onClick={() => close()}>
                        Cancel
                      </ButtonE1>
                      <ButtonE1 type="button" onClick={onClickLogout} outline>
                        Confirm
                      </ButtonE1>
                    </ButtonContainer>
                  </LogoutPopUp>
                </>
              )}
            </Popup>
          </HeaderIconsContainer>
        </HeaderContainer>
      )
    }}
  </ThemeContext.Consumer>
)

export default withRouter(Header)
