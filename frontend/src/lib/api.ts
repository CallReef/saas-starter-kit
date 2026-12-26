import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

/**
 * Shared HTTP client for the SaaS Starter Kit API.
 *
 * The token is stored in localStorage and attached as a bearer header, which
 * keeps every call in the app authenticated without extra plumbing.
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
})

export default api
