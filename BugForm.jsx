import React, { useState } from 'react'

export default function BugForm({ onCreate }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim().length < 3) return
    onCreate({ title, description })
    setTitle(''); setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} data-testid="bug-form">
      <input data-testid="title-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="Bug title" />
      <textarea data-testid="desc-input" value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <button data-testid="submit-btn" type="submit">Report Bug</button>
    </form>
  )
}
