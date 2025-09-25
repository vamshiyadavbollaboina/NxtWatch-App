import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import {
  LoginContainer,
  ShadowContainer,
  ImageEl,
  FormContainer,
  InputEl,
  LabelEl,
  InputContainer,
  LoginButton,
  ErrorMessage,
  Credentials,
} from './styledComponents'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showpassword: false,
    showSubmitError: false,
    errorMsg: '',
  }

  onClickShowPassword = () => {
    this.setState(prev => ({showpassword: !prev.showpassword}))
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 90,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = ' https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {
      username,
      password,
      showpassword,
      showSubmitError,
      errorMsg,
    } = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <LoginContainer>
        <Credentials>
          <p>
            User credentials <br />
            username: rahul <br />
            password: rahul@2021
          </p>
        </Credentials>
        <ShadowContainer>
          <ImageEl
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />
          <FormContainer onSubmit={this.submitForm}>
            <InputContainer>
              <LabelEl htmlFor="username">USERNAME</LabelEl>
              <InputEl
                type="text"
                id="username"
                value={username}
                onChange={this.onChangeUsername}
                placeholder="Username"
              />
            </InputContainer>
            <InputContainer>
              <LabelEl htmlFor="password">PASSWORD</LabelEl>
              <InputEl
                type={showpassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={this.onChangePassword}
                placeholder="Password"
              />
            </InputContainer>
            <InputContainer row>
              <InputEl
                type="checkbox"
                id="showpassword"
                onClick={this.onClickShowPassword}
              />
              <LabelEl htmlFor="showpassword">Show Password</LabelEl>
            </InputContainer>
            <LoginButton>Login</LoginButton>
            {showSubmitError && <ErrorMessage>{`*${errorMsg}`}</ErrorMessage>}
          </FormContainer>
        </ShadowContainer>
      </LoginContainer>
    )
  }
}

export default LoginForm
