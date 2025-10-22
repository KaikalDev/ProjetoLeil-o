import { styled } from 'styled-components'

export const Input = styled.input`
  padding: 8px 12px;
  font-size: 1rem;
  border: 2px solid #ccc;
  border-radius: 6px;
  width: 100%;
  text-align: right;
  background-color: transparent;
  text-align: center;

  &:focus {
    outline: none;
    border-color: #007bff;
  }
`
