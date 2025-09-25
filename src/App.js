import {Route, Switch, Redirect} from 'react-router-dom'
import {Component} from 'react'
import LoginForm from './Components/LoginForm'
import Home from './Components/Home'
import VideoItemDetails from './Components/VideoItemDetails'
import Trending from './Components/Trending'
import Gaming from './Components/Gaming'
import SavedVideos from './Components/SavedVideos'
import NotFound from './Components/NotFound'
import ProtectedRoute from './Components/ProtectedRoute'
import ThemeContext from './context/ThemeContext'
import './App.css'

class App extends Component {
  state = {
    isDarkTheme: false,
    activeMenu: 'Home',
    savedVideoList: [],
  }

  changeTheme = () => {
    this.setState(prev => ({isDarkTheme: !prev.isDarkTheme}))
  }

  changeMenu = value => {
    this.setState({activeMenu: value})
  }

  addSavedVideos = videoDetails => {
    this.setState(prev => {
      const exists = prev.savedVideoList.some(v => v.id === videoDetails.id)
      return {
        savedVideoList: exists
          ? prev.savedVideoList.filter(v => v.id !== videoDetails.id)
          : [...prev.savedVideoList, videoDetails],
      }
    })
  }

  render() {
    const {isDarkTheme, activeMenu, savedVideoList} = this.state
    return (
      <ThemeContext.Provider
        value={{
          isDarkTheme,
          changeTheme: this.changeTheme,
          activeMenu,
          changeActiveMenu: this.changeMenu,
          savedVideoList,
          addSavedVideos: this.addSavedVideos,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </ThemeContext.Provider>
    )
  }
}

export default App
