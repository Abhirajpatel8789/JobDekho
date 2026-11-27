import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import API from '../Utils/axios'
import { loginUser, setAuthLoading, logoutUser } from '../Redux/authSlice'

const AuthInitializer = ({ children }) => {

    const dispatch = useDispatch()

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await API.get('/auth/profile')
                dispatch(loginUser(res.data.user))
            } catch (error) {
                dispatch(logoutUser())
            } finally {
                dispatch(setAuthLoading(false))
            }
        }

        checkAuth()
    }, [dispatch])

    return children
}

export default AuthInitializer