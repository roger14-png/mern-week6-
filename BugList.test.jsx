import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import BugList from '../components/BugList'

describe('BugList', () => {
  it('shows empty state', () => {
    render(<BugList bugs={[]} />)
    expect(screen.getByTestId('empty')).toBeInTheDocument()
  })

  it('renders items', () => {
    const bugs = [{ _id: '1', title: 'X', description: 'd', status: 'open' }]
    render(<BugList bugs={bugs} />)
    expect(screen.getByTestId('bug-item')).toBeInTheDocument()
  })
})
