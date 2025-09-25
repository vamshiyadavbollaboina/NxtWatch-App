import styled from 'styled-components'

export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background-color: ${props => (props.Theme ? '#212121' : '#ffffff')};
  @media (max-width: 767px) {
    padding-bottom: 29px;
  }
`

export const HeaderIconsContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 180px;
  @media (max-width: 500px) {
    display: none;
  }
`

export const Button = styled.button`
  background-color: ${props => (props.outline ? 'transparent' : '#3b82f6')};
  width: 80px;
  height: 35px;
  margin: 5px;
  color: ${props => (props.outline ? '#3b82f6' : 'white')};
  border-radius: 5px;
  outline: none;
  border: 1px solid #3b82f6;
`

export const CloseButton = styled.div`
  align-self: flex-end;
  margin-top: 10px;
  margin-right: 10px;
`

export const WebsiteImage = styled.img`
  cursor: ${props => props.cursor || 'pointer'};
  @media (max-width: 767px) {
    height: ${props => props.height || '25px'};
  }
  @media (min-width: 768px) {
    height: 30px;
    margin: 0px ${props => props.margin || '10px'};
  }
`

export const ProfileImage = styled.img`
  height: 30px;
  margin-right: 12px;
`

export const IconButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: ${props => (props.Theme ? '#f9f9f9' : '#231f20')};
`

export const LogoutButton = styled.button`
  background-color: transparent;
  color: ${props => (props.Theme ? '#ffffff' : '#4f46e5')};
  border-style: solid;
  border-width: 2px;
  border-color: ${props => (props.Theme ? '#ffffff' : '#4f46e5')};
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
`

export const LogoutPopUp = styled.div`
  background-color: #383838;
  height: 130px;
  width: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #ffff;
  padding: 20px;
  border-radius: 5px;
`

export const LogoutHeading = styled.p`
  font-family: 'Roboto';
`

export const ButtonE1 = styled.button`
  height: 30px;
  width: 80px;
  border-color: ${props => (props.outline ? 'transparent' : '#f8fafc')};
  border-radius: 2px;
  background-color: ${props => (props.outline ? '#4f46e5' : 'transparent')};
  color: #f8fafc;
  font-weight: bold;
  cursor: pointer;
`

export const ButtonContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 20px;
`
