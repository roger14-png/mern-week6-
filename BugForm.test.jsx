import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import BugForm from '../components/BugForm'

describe('BugForm', () => {
  it('submits valid form', () => {
    const handleCreate = vi.fn()
    render(<BugForm onCreate={handleCreate} />)
    fireEvent.change(screen.getByTestId('title-input'), { target: { value: 'Bug X' } })
    fireEvent.change(screen.getByTestId('desc-input'), { target: { value: 'desc' } })
    fireEvent.click(screen.getByTestId('submit-btn'))
    expect(handleCreate).toHaveBeenCalledWith({ title: 'Bug X', description: 'desc' })
  })
})
