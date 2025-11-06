import { render, screen } from '@testing-library/react'
import Home from '../src/app/page'

// Mock the Lucide React icons
jest.mock('lucide-react', () => ({
  Shield: () => <div data-testid="shield-icon" />,
  Lock: () => <div data-testid="lock-icon" />,
  Users: () => <div data-testid="users-icon" />,
  Zap: () => <div data-testid="zap-icon" />,
}))

describe('Home', () => {
  it('renders the homepage', () => {
    render(<Home />)
    
    const heading = screen.getByText('Next.js Secure Project')
    expect(heading).toBeInTheDocument()
    
    const description = screen.getByText(/A modern, secure web application/i)
    expect(description).toBeInTheDocument()
  })
  
  it('displays feature cards', () => {
    render(<Home />)
    
    expect(screen.getByText('Secure Authentication')).toBeInTheDocument()
    expect(screen.getByText('Data Protection')).toBeInTheDocument()
    expect(screen.getByText('User Management')).toBeInTheDocument()
    expect(screen.getByText('Modern Stack')).toBeInTheDocument()
  })
  
  it('has navigation buttons', () => {
    render(<Home />)
    
    const getStartedButton = screen.getByText('Get Started')
    const viewPostsButton = screen.getByText('View Posts')
    
    expect(getStartedButton).toBeInTheDocument()
    expect(viewPostsButton).toBeInTheDocument()
  })
})
