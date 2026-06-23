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

export const useBasketQuery = () => {
    return useQuery({
        queryKey: ['basket'],
        queryFn: async () => {
            const { data } = await $authApi.get('/Cart')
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

            const { data } = await $authApi.post('/Favorites', { productId })
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['favorites'] })
        }
    })
}

export const useAddToBasketMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (productId) => {
            const { data } = await $authApi.post('/Cart', { productId, quantity: 1 })
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['basket'] })
        }
    })
}

export const useDeleteFromBasketMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (productId) => {
            const { data } = await $authApi.delete(`/Cart/${productId}`)
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['basket'] })
        }
    })
}

export const useCreateOrderMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ order, cartItems }) => {
            const { data } = await $authApi.post('/Orders', order)

            await Promise.all(
                cartItems.map((item) => {
                    const product = item.product || item
                    return $authApi.delete(`/Cart/${product._id}`)
                })
            )

            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['basket'] })
            queryClient.invalidateQueries({ queryKey: ['orders'] })
        }
    })
}

export const useOrdersQuery = () => {
    return useQuery({
        queryKey: ['orders'],
        queryFn: async () => {
            const { data } = await $authApi.get('/Orders')
            return data
        }
    })
}
