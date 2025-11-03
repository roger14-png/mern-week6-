import React, { useEffect, useState } from 'react'
import { fetchBugs, createBug, updateBug, deleteBug } from './api/bugsApi'
import BugForm from './components/BugForm'
import BugList from './components/BugList'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  const [bugs, setBugs] = useState([])
  const [error, setError] = useState(null)

  const load = async () => {
    try {
      const data = await fetchBugs()
      setBugs(data)
    } catch (err) {
      setError(err.message || 'Failed to load')
    }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (payload) => {
    try {
      const created = await createBug(payload)
      setBugs(prev => [created, ...prev])
    } catch (err) { setError(err.message) }
  }

  const handleUpdate = async (id, patch) => {
    try {
      const updated = await updateBug(id, patch)
      setBugs(prev => prev.map(b => b._id === id ? updated : b))
    } catch (err) { setError(err.message) }
  }

  const handleDelete = async (id) => {
    try {
      await deleteBug(id)
      setBugs(prev => prev.filter(b => b._id !== id))
    } catch (err) { setError(err.message) }
  }

  if (error) return <div data-testid="error">Error: {error}</div>

  return (
    <ErrorBoundary>
      <div style={{ padding: 20 }}>
        <h1>MERN Bug Tracker</h1>
        <BugForm onCreate={handleCreate} />
        <BugList bugs={bugs} onUpdate={handleUpdate} onDelete={handleDelete} />
      </div>
    </ErrorBoundary>
  )
}
