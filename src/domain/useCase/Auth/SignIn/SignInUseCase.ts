import { useNavigate } from 'react-router-dom'
import { usePostUserMutation } from '../../../../data/store/apis'
import { signInInterface } from '../../../models'

export const useCaseSignIn = (setMatches: (value: boolean) => void) => {
    const navigate = useNavigate()
    const [makeRequest, { isError }] = usePostUserMutation()

    const signIn = async (props: signInInterface) => {
        if ((props.password !== props.confirmPassword)
            || (props.email !== props.confirmEmail)) {
            setMatches(true)
            return
        }
        setMatches(false)
        const response: any = await makeRequest(props)
        if (response?.data) {
            navigate('/auth/login')
        }
    }

    return { signIn, isError }
}

