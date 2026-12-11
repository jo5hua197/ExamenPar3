import { api } from '../../../conf/Api'
import type { CategoriesResponse } from '../types'

export const getCategories = async (page: number, limit: number) => {
  const { data } = await api.get<CategoriesResponse>('/categories', { params: { page, limit } })
  return data
}
