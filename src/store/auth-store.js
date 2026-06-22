import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { $mainApi } from "../api/axios"


export const useLoginMutation = () => {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: async (payload) => {
            const response = await $mainApi.post('/auth/sign-in', payload)
            return response.data 
        },
        onSuccess:(respData) => {
            localStorage.setItem('accessToken', respData.accessToken)
            navigate('/')
        }
    })
    
}

export const useRegisterMutation = () => {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: async (payload) => {
            const response = await $mainApi.post('/auth/sign-up', payload)
            return response.data
        },
        onSuccess: (respData) => {
            localStorage.setItem('accessToken', respData.accessToken)
            navigate('/')
        }
    })

}
