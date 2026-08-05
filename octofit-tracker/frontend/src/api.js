import { useEffect, useState } from 'react'

const codespaceName = import.meta.env.VITE_CODESPACE_NAME
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : 'http://localhost:8000/api'

export function buildApiUrl(resource, endpointPath = `/api/${resource}/`) {
  if (endpointPath.startsWith('http')) {
    return endpointPath
  }

  return `${apiBaseUrl}${endpointPath.replace('/api', '')}`
}

function normalizeCollection(payload, resource) {
  if (Array.isArray(payload)) {
    return payload
  }

  const collectionKeys = [resource, 'results', 'data', 'items', 'docs', 'records']
  const collectionKey = collectionKeys.find((key) => Array.isArray(payload?.[key]))

  return collectionKey ? payload[collectionKey] : []
}

export function useApiCollection(resource, endpointPath) {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadResource() {
      try {
        setStatus('loading')
        setError('')

        const response = await fetch(buildApiUrl(resource, endpointPath), {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const payload = await response.json()
        setItems(normalizeCollection(payload, resource))
        setStatus('ready')
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
          setStatus('error')
        }
      }
    }

    loadResource()

    return () => controller.abort()
  }, [resource, endpointPath])

  return { items, status, error, endpoint: buildApiUrl(resource, endpointPath) }
}