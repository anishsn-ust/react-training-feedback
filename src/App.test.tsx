import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { describe, expect, it } from 'vitest'

describe('App', () => {
  it('checks the excellent action', async() => {
    render(<App />)
    const button = await screen.findByRole("button", {name: /Excellent/i});
    fireEvent.click(button);
    const acknknoledgeElm = await screen.findByTestId("msg");
    expect(acknknoledgeElm).toHaveTextContent("Glad, you had very good experience");

  }),
   it('checks the Good action', async() => {
    render(<App />)
    const button = await screen.findByRole("button", {name: /Good/i});
    fireEvent.click(button);
    const acknknoledgeElm = await screen.findByTestId("msg");
    expect(acknknoledgeElm).toHaveTextContent("Hope, next time you will have better experience");

  }),
   it('checks the Average action', async() => {
    render(<App />)
    const button = await screen.findByRole("button", {name: /Average/i});
    fireEvent.click(button);
    const acknknoledgeElm = await screen.findByTestId("msg");
    expect(acknknoledgeElm).toHaveTextContent("Thank you for your feedback, we will try to improve");

  }),
   it('checks the Poor action', async() => {
    render(<App />)
    const button = await screen.findByRole("button", {name: /Poor/i});
    fireEvent.click(button);
    const acknknoledgeElm = await screen.findByTestId("msg");
    expect(acknknoledgeElm).toHaveTextContent("Sorry for your bad experience!!");

  })
})