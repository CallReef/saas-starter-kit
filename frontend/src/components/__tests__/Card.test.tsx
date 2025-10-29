import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import '@testing-library/jest-dom'

// Jest globals
declare global {
  const describe: typeof import('@jest/globals').describe
  const it: typeof import('@jest/globals').it
  const expect: typeof import('@jest/globals').expect
}

describe('Card Components', () => {
  it('renders Card with children', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeTruthy()
  })

  it('renders CardHeader with title and description', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
          <CardDescription>Test Description</CardDescription>
        </CardHeader>
      </Card>
    )
    expect(screen.getByText('Test Title')).toBeTruthy()
    expect(screen.getByText('Test Description')).toBeTruthy()
  })

  it('renders CardContent', () => {
    render(
      <Card>
        <CardContent>Card content</CardContent>
      </Card>
    )
    expect(screen.getByText('Card content')).toBeTruthy()
  })

  it('renders CardFooter', () => {
    render(
      <Card>
        <CardFooter>Card footer</CardFooter>
      </Card>
    )
    expect(screen.getByText('Card footer')).toBeTruthy()
  })

  it('applies custom className', () => {
    render(<Card className="custom-class">Card content</Card>)
    const card = screen.getByText('Card content')
    expect(card.classList.contains('custom-class')).toBe(true)
  })
})
