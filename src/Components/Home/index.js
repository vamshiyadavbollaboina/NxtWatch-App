import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {HomePageContainer, Body} from './styledComponents'
import MenuBar from '../MenuBar'
import Header from '../Header'
import HomeBody from '../HomeBody'
import ThemeContext from '../../context/ThemeContext'

class Home extends Component {
  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }

    return (
      <ThemeContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <HomePageContainer data-testid="home" $isDarkTheme={isDarkTheme}>
              <Header />
              <Body>
                <MenuBar />
                <HomeBody />
              </Body>
            </HomePageContainer>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
