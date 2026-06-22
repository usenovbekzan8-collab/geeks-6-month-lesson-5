import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { $authApi } from "../api/axios"

export const useProductsQuery = () => {
    return useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const { data } = await $authApi.get('/products')
            return data
        }
    })
} 

export const useFavoritesQuery = () => {
    return useQuery({
        queryKey: ['favorites'],
        queryFn: async () => {
            const { data } = await $authApi.get('/Favorites')
            return data 
        }
    })
}

export const useToggleFavoriteMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ productId, isFavorite }) => {
            if (isFavorite) {
                const { data } = await $authApi.delete(`/Favorites/${productId}`)
                return data
            }

            const { data } = await $authApi.post('/Favorites', { product: productId })
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['favorites'] })
        }
    })
}
