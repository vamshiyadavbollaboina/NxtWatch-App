import styled from 'styled-components'

export const MenubarContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: ${props => (props.$isDarkTheme ? '#212121' : '#ffffff')};
  width: 300px;
  height: 100vh;
`

export const MenuItemsContainer = styled.ul`
  display: flex;
  flex-direction: column;
  background-color: transparent;
  margin: 0;
  list-style-type: none;
  padding: 0px;
  width: 300px;
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#212121')};
`

export const ItemsContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 10px;
  padding: 12px 15px;
  border-radius: 6px;
  cursor: pointer;

  color: ${props => {
    if (props.active) {
      return props.$isDarkTheme ? '#ff0' : '#ff0000'
    }
    return props.$isDarkTheme ? '#ffffff' : '#231f20'
  }};

  background-color: ${props => {
    if (props.active) {
      return props.$isDarkTheme ? '#383838' : '#e6e6e6'
    }
    return 'transparent'
  }};
`

export const MenuHeading = styled.li`
  font-size: 18px;
  font-family: 'Roboto';
  margin-left: 10px;
  color: inherit;
`

export const ContactusHeading = styled.p`
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
  margin-left: 10px;
  font-family: 'Roboto';
  font-size: 17px;
`

export const SocialWebIconContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin-left: 10px;
`

export const SocialWebIcon = styled.img`
  height: 30px;
  margin-right: 10px;
`
export const ContactUsContent = styled.p`
  color: ${props => (props.$isDarkTheme ? '#ffffff' : '#0f0f0f')};
  margin-left: 10px;
  font-family: 'Roboto';
  font-size: 17px;
  width: 180px;
  font-weight: 600;
  margin-top: 25px;
`
