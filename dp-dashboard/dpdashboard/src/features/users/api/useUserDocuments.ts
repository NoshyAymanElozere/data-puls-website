import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import i18n from '@/shared/i18n/i18n'
import api, { getErrorMessage } from '@/shared/services/axios'
import type { LaravelPaginatedResponse, SuccessResponse } from '@/shared/types/laravel'
import { buildQueryParams } from '@/shared/utils/query-params'
import type { UserDocument } from '../types/documents'
import '../i18n/documents'

export function useUserDocuments(
  userId: number | null | undefined,
  page = 1,
  search = '',
  perPage = 10,
  includeFamily = false
) {
  return useQuery({
    queryKey: ['user-documents', userId, page, search, perPage, includeFamily],
    queryFn: async () => {
      if (!userId) return null
      const params = buildQueryParams({
        page,
        search,
        per_page: perPage,
        include_family: includeFamily ? true : undefined,
      })
      const response = await api.get<LaravelPaginatedResponse<UserDocument>>(
        `/users/${userId}/documents?${params}`
      )
      return response.data
    },
    enabled: !!userId,
  })
}

export function useUserDocumentDetail(
  userId: number | null | undefined,
  documentId: number | null | undefined
) {
  return useQuery({
    queryKey: ['user-document-detail', userId, documentId],
    queryFn: async () => {
      const response = await api.get<SuccessResponse<UserDocument>>(
        `/users/${userId}/documents/${documentId}`
      )
      return response.data.data
    },
    enabled: !!userId && !!documentId,
  })
}

export function useDeleteUserDocument(userId: number | null | undefined) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (documentId: number) => {
      const response = await api.delete<SuccessResponse<unknown>>(
        `/users/${userId}/documents/${documentId}`
      )
      return response.data
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['user-documents', userId] })
      qc.invalidateQueries({ queryKey: ['user', userId] })
      toast.success(res?.message || i18n.t('documentDeleted'))
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, i18n.t('documentDeleteFailed')))
    },
  })
}
