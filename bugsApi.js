import axios from 'axios'

const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/bugs'

export async function fetchBugs() {
  const res = await axios.get(base)
  return res.data
}

export async function createBug(payload) {
  const res = await axios.post(base, payload)
  return res.data
}

export async function updateBug(id, payload) {
  const res = await axios.put(`${base}/${id}`, payload)
  return res.data
}

export async function deleteBug(id) {
  await axios.delete(`${base}/${id}`)
}
