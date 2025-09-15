import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { describe, expect, it } from 'vitest'

describe('App', () => {
  it('renders the App component', async() => {
    render(<App />)
    const button = await screen.findByRole("button", {name: /Excellent/i});
    fireEvent.click(button);
    const acknknoledgeElm = await screen.findByTestId("msg");
    expect(acknknoledgeElm).toHaveTextContent("Glad, you had very good experience");

  })
})