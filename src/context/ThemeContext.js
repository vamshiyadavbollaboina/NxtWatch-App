import React from 'react'

const ThemeContext = React.createContext({
  isDarkTheme: false,
  changeTheme: () => {},
  activeMenu: 'Home',
  changeActiveMenu: () => {},
  savedVideoList: [],
  addVideos: () => {},
})

export default ThemeContext
