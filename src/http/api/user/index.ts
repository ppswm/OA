import type { CurrentUserResponseData } from './type'
import { request } from '@/http/request/axios'

/** 获取当前登录用户详情 */
export function getCurrentUserApi() {
  return request<CurrentUserResponseData>({
    url: 'users/me',
    method: 'get',
  })
}
