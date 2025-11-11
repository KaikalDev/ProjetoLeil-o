import styled from 'styled-components'

export const LoginContainer = styled.div`
  width: 100vw;
  height: 100vh;
  position: absolute;
  z-index: 1;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  form {
    padding: 12px;
    background-color: #fff;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;

    h2 {
      color: black;
    }

    div {
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: left;

      label {
        color: black;
      }

      input {
        padding: 8px 12px;
        font-size: 1rem;
        border: 2px solid #ccc;
        border-radius: 6px;
        width: 100%;
        text-align: left;
        background-color: transparent;
        color: black;
      }
    }
    button {
      padding: 8px 12px;
      font-size: 1rem;
      border: 2px solid lightgreen;
      border-radius: 6px;
      background-color: green;
      cursor: pointer;
    }
  }
`
