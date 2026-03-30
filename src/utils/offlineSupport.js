export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((registration) => {
          console.log('Service Worker registered successfully:', registration.scope)
        })
        .catch((error) => {
          console.log('Service Worker registration failed:', error)
        })
    })
  }
}

export const cacheMineral = async (mineral) => {
  if ('caches' in window) {
    const cache = await caches.open('xscan-minerals')
    await cache.put(
      `/api/minerals/${mineral.id}`,
      new Response(JSON.stringify(mineral))
    )
  }
}

export const getCachedMineral = async (id) => {
  if ('caches' in window) {
    const cache = await caches.open('xscan-minerals')
    const response = await cache.match(`/api/minerals/${id}`)
    if (response) {
      return await response.json()
    }
  }
  return null
}

export const isOnline = () => {
  return navigator.onLine
}

export const saveOfflineData = (key, data) => {
  try {
    localStorage.setItem(`xscan_offline_${key}`, JSON.stringify(data))
    return true
  } catch (error) {
    console.error('Failed to save offline data:', error)
    return false
  }
}

export const getOfflineData = (key) => {
  try {
    const data = localStorage.getItem(`xscan_offline_${key}`)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error('Failed to get offline data:', error)
    return null
  }
}

export const clearOfflineData = (key) => {
  try {
    localStorage.removeItem(`xscan_offline_${key}`)
    return true
  } catch (error) {
    console.error('Failed to clear offline data:', error)
    return false
  }
}