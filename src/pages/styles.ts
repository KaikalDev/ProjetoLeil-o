import styled from 'styled-components'

export const LeilaoContainer = styled.div`
  height: 100vh;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  .Box {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .lances {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    max-width: 40%;
    width: 100%;

    h2 {
      font-size: 20px;
      margin-bottom: 12px;
    }

    ul {
      list-style: none;
      text-align: left;
      width: 100%;
      padding: 12px;
      border: 1px solid #bbb;

      li {
        text-align: center;
        padding: 8px;
        background-color: #999;
        border: 1px solid #bbb;
      }
    }
  }

  .userInfos {
    max-width: 40%;
    width: 100%;
    padding: 12px;
    border: 1px solid #bbb;

    .user {
      display: flex;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .inputBox {
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: left;

      > div {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;

        button {
          padding: 8px 12px;
          font-size: 1rem;
          border: 2px solid lightgreen;
          border-radius: 6px;
          background-color: green;
          cursor: pointer;
        }
      }
    }
  }
`
