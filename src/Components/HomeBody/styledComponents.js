import styled from 'styled-components'
import {BiSearch} from 'react-icons/bi'

export const HomeBodyContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.$isDarkTheme ? '#0f0f0f' : '#ffffff')};
  width: 100%;
  padding: 10px;
`
export const AdContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  height: 200px;
  padding: 5px;
`

export const WebSiteLogo = styled.img`
  height: 30px;
  width: 140px;
`
export const Content = styled.p`
  font-family: 'Roboto';
  color: #181818;
`
export const PurchaseButton = styled.button`
  height: 35px;
  width: 100px;
  color: #181818;
  font-family: 'Roboto';
  font-weight: 500;
  border-color: #181818;
  background-color: #ffff;
`
export const WebSiteLogoContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`

export const ExitButton = styled.button`
  background-color: transparent;
  border: None;
`

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  width: 300px;
  border: 1px solid #ccc;
  border-radius: 6px;
  margin-top: 10px;
  background-color: ${props => (props.$isDarkTheme ? '#333' : '#fff')};
`

export const SearchInput = styled.input`
  flex: 1;
  border: none;
  padding: 8px 12px;
  font-size: 16px;
  background-color: transparent;
  color: ${props => (props.$isDarkTheme ? '#fff' : '#000')};
`

export const SearchButton = styled.button`
  border: none;
  background-color: ${props => (props.$isDarkTheme ? '#555' : '#eee')};
  padding: 8px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${props => (props.$isDarkTheme ? '#666' : '#ddd')};
`

export const SearchIcon = styled(BiSearch)`
  font-size: 20px;
  color: ${props => (props.$isDarkTheme ? '#fff' : '#000')};
`

export const LoaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 100vh;
`

export const VideosContainer = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: row;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  margin-top: 20px;
  gap: 16px;
`

export const FailureViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  min-height: 300px;
  background-color: ${props => (props.$isDarkTheme ? '#f9f9f9' : '#181818')};
`

export const FailureViewImage = styled.img`
  width: 250px;
  margin-bottom: 20px;
`

export const FailureViewText = styled.h1`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${props => (props.$isDarkTheme ? '#f9f9f9' : '#181818')};
  margin-bottom: 15px;
`

export const RetryButton = styled.button`
  padding: 10px 20px;
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`
export const ParaE1 = styled.p`
  font-family: 'Roboto';
  color: #475569;
`

export const NoSearchResultFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
`

export const NoSearchResultFoundImg = styled.img`
  height: 400px;
  width: 400px;
`

export const NoSearchHeading = styled.h1`
  font-family: 'Roboto';
  color: #475569;
`

export const NoSearchDescription = styled.p`
  font-family: 'Roboto';
  color: #475569;
`
