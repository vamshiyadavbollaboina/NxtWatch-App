import {Link} from 'react-router-dom'
import {Component} from 'react'
import {AiFillHome, AiFillFire} from 'react-icons/ai'
import {IoLogoGameControllerB} from 'react-icons/io'
import {RiMenuAddLine} from 'react-icons/ri'
import {
  MenubarContainer,
  MenuItemsContainer,
  ItemsContainer,
  MenuHeading,
  ContactusHeading,
  SocialWebIconContainer,
  SocialWebIcon,
  ContactUsContent,
} from './styledComponents'
import ThemeContext from '../../context/ThemeContext'

class MenuBar extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme, activeMenu, changeActiveMenu} = value
          return (
            <MenubarContainer $isDarkTheme={isDarkTheme}>
              <MenuItemsContainer $isDarkTheme={isDarkTheme}>
                <Link to="/" style={{textDecoration: 'none'}}>
                  <ItemsContainer
                    $isDarkTheme={isDarkTheme}
                    active={activeMenu === 'Home'}
                    onClick={() => changeActiveMenu('Home')}
                  >
                    <AiFillHome size={24} />
                    <MenuHeading>Home</MenuHeading>
                  </ItemsContainer>
                </Link>

                <Link to="/trending" style={{textDecoration: 'none'}}>
                  <ItemsContainer
                    $isDarkTheme={isDarkTheme}
                    active={activeMenu === 'Trending'}
                    onClick={() => changeActiveMenu('Trending')}
                  >
                    <AiFillFire size={24} />
                    <MenuHeading>Trending</MenuHeading>
                  </ItemsContainer>
                </Link>

                <Link to="/gaming" style={{textDecoration: 'none'}}>
                  <ItemsContainer
                    $isDarkTheme={isDarkTheme}
                    active={activeMenu === 'Gaming'}
                    onClick={() => changeActiveMenu('Gaming')}
                  >
                    <IoLogoGameControllerB size={24} />
                    <MenuHeading>Gaming</MenuHeading>
                  </ItemsContainer>
                </Link>

                <Link to="/saved-videos" style={{textDecoration: 'none'}}>
                  <ItemsContainer
                    $isDarkTheme={isDarkTheme}
                    active={activeMenu === 'Saved videos'}
                    onClick={() => changeActiveMenu('Saved videos')}
                  >
                    <RiMenuAddLine size={24} />
                    <MenuHeading>Saved videos</MenuHeading>
                  </ItemsContainer>
                </Link>
              </MenuItemsContainer>
              <MenuItemsContainer>
                <ContactusHeading $isDarkTheme={isDarkTheme}>
                  CONTACT US
                </ContactusHeading>
                <SocialWebIconContainer>
                  <SocialWebIcon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                  />
                  <SocialWebIcon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png "
                    alt="twitter logo"
                  />
                  <SocialWebIcon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                  />
                </SocialWebIconContainer>
                <ContactUsContent $isDarkTheme={isDarkTheme}>
                  Enjoy! Now to see your channels and recommendations!
                </ContactUsContent>
              </MenuItemsContainer>
            </MenubarContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default MenuBar
