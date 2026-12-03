import Cookies from 'js-cookie'

const TokenKey = 'Admin-Token'
let resetToken = ''

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function removeToken() {
  clearResetToken()
  return Cookies.remove(TokenKey)
}

export function setResetToken(token) {
  resetToken = token || ''
}

export function getResetToken() {
  return resetToken
}

export function clearResetToken() {
  resetToken = ''
}
