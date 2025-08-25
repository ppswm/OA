import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  setToken as _setToken,
  getToken,
  removeToken,
} from '@@/utils/cache/cookies'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken() || '')
  const roles = ref<string[]>([])
  const username = ref<string>('')

  // 设置 Token
  const setToken = (value: string) => {
    _setToken(value)
    token.value = value
  }

  // 获取用户详情

  return { token, roles, username, setToken }
})
