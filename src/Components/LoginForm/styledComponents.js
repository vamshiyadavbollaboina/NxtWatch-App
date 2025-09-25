import styled from 'styled-components'

export const LoginContainer = styled.div`
  display: flex;
  height: 100vh;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const ShadowContainer = styled.div`
  padding: 40px 20px;
  box-shadow: 0 2px 6px #c6c9cc;
  border-radius: 10px;
  background-color: #ffffff;

  @media (max-width: 767px) {
    width: 90%;
  }
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: ${props => (props.row ? 'row' : 'column')};
  margin-top: 10px;
  align-self: center;
`

export const ImageEl = styled.img`
  width: 60%;
  margin-bottom: 20px;
  margin-left: 20%;
`

export const FormContainer = styled.form``

export const LabelEl = styled.label`
  margin-bottom: 2px;
  font-size: 12px;
  font-weight: 500;
  cursor: ${props => props.cursor};
  color: #475569;
`

export const InputEl = styled.input`
    padding: 10px;
    outline: none;
    color:  #475569;
    border-radius: 3px;
    border: solid 1px #7e858e;
}
`

export const LoginButton = styled.button`
  color: #ffffff;
  background-color: #4f46e5;
  width: 100%;
  cursor: pointer;
  border: 0px;
  outline: none;
  padding: 10px;
  border-radius: 4px;
  margin-top: 15px;
`
export const ErrorMessage = styled.p`
  color: red;
  font-family: Roboto;
  font-size: 13px;
  font-weight: 500;
`

export const Credentials = styled.div`
  color: rgb(74, 68, 68);
  align-self: flex-start;
  width: 130px;
  font-size: 10px;
  margin-left: 20px;
`
