// Spotify login: Authorization Code flow with PKCE (no client secret in the browser)
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID
const AUTH_ENDPOINT = import.meta.env.VITE_AUTH_ENDPOINT
const TOKEN_ENDPOINT = import.meta.env.VITE_TOKEN_ENDPOINT
const SCOPE = 'user-top-read playlist-read-private'

const AUTH_KEY = 'spotify_auth'
const PENDING_KEY = 'spotify_login'

// Must match a Redirect URI in the Spotify dashboard exactly, trailing slash included
const redirectUri = () => `${location.origin}/`

function base64Url(bytes) {
    return btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '')
}

const randomString = () => base64Url(crypto.getRandomValues(new Uint8Array(48)))

function readAuth() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_KEY))
    } catch {
        return null
    }
}

async function requestToken(params) {
    const res = await fetch(TOKEN_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ client_id: CLIENT_ID, ...params })
    })

    if (!res.ok) {
        const error = new Error(`Token request failed: ${res.status}`)
        error.rejected = res.status === 400 || res.status === 401
        throw error
    }

    const data = await res.json()
    const auth = {
        accessToken: data.access_token,
        // Spotify may omit the refresh token: the previous one then stays valid
        refreshToken: data.refresh_token || params.refresh_token,
        expiresAt: Date.now() + data.expires_in * 1000
    }
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth))
    return auth
}

export const isLoggedIn = () => Boolean(readAuth()?.refreshToken)

export function logout() {
    localStorage.removeItem(AUTH_KEY)
}

export async function login() {
    const verifier = randomString()
    const state = randomString()
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))

    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ verifier, state }))

    location.assign(`${AUTH_ENDPOINT}?${new URLSearchParams({
        client_id: CLIENT_ID,
        response_type: 'code',
        redirect_uri: redirectUri(),
        scope: SCOPE,
        state,
        code_challenge_method: 'S256',
        code_challenge: base64Url(new Uint8Array(digest))
    })}`)
}

// Finishes the login when Spotify has sent the user back with ?code or ?error
export async function handleRedirect() {
    const query = new URLSearchParams(location.search)
    const code = query.get('code')
    if (!query.has('state') || !(code || query.has('error'))) return

    const pending = JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null')
    sessionStorage.removeItem(PENDING_KEY)

    try {
        if (!code || !pending || pending.state !== query.get('state')) {
            throw new Error(query.get('error') || 'Login state mismatch')
        }
        await requestToken({
            grant_type: 'authorization_code',
            code,
            redirect_uri: redirectUri(),
            code_verifier: pending.verifier
        })
        history.replaceState(null, '', '/')
    } catch (error) {
        console.error(error)
        history.replaceState(null, '', '/login?failed')
    }
}

let refreshing = null

async function refresh(refreshToken) {
    try {
        return await requestToken({ grant_type: 'refresh_token', refresh_token: refreshToken })
    } catch (error) {
        // Another tab may have already swapped the refresh token for a new one
        const current = readAuth()
        if (current && current.refreshToken !== refreshToken) return current
        if (error.rejected) {
            logout()
            location.assign('/login')
        }
        throw error
    }
}

export async function getAccessToken({ force = false } = {}) {
    const auth = readAuth()
    if (!auth) throw new Error('Not logged in')
    if (!force && Date.now() < auth.expiresAt - 60_000) return auth.accessToken

    // Parallel requests share a single refresh
    refreshing ??= refresh(auth.refreshToken).finally(() => { refreshing = null })
    return (await refreshing).accessToken
}
