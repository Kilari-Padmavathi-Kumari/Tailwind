function base64Encode(obj) {
  return btoa(JSON.stringify(obj))
}

function base64Decode(str) {
  return JSON.parse(atob(str))
}

export function createToken(payload) {
  const header = {
    alg: 'HS256',
    typ: 'JWT',
  }

  const encodedHeader = base64Encode(header)
  const encodedPayload = base64Encode(payload)

  const fakeSignature = btoa(encodedHeader + encodedPayload).slice(0, 20)

  return `${encodedHeader}.${encodedPayload}.${fakeSignature}`
}

export function decodeToken(token) {
  if (!token) return null

  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const payload = base64Decode(parts[1])
    return payload
  } catch {
    return null
  }
}

export function isTokenExpired(token) {
  const payload = decodeToken(token)
  if (!payload || !payload.exp) return false

  return Date.now() > payload.exp
}
