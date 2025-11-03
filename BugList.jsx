import React from 'react'

export default function BugList({ bugs = [], onDelete, onUpdate }) {
  if (!bugs.length) return <p data-testid="empty">No bugs reported</p>
  return (
    <ul>
      {bugs.map(b => (
        <li key={b._id} data-testid="bug-item">
          <strong>{b.title}</strong>
          <p>{b.description}</p>
          <p>Status: {b.status}</p>
          <button onClick={() => onUpdate(b._id, { status: 'resolved' })}>Resolve</button>
          <button onClick={() => onDelete(b._id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
