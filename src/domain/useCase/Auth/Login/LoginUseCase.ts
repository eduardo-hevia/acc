import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { usePostUserMutation } from "../../../../data/store/apis";
import { setLogin, setLogout } from "../../../store";
import { loginInterface } from "../../../models";

export const useCaseLogin = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [makeRequest, { isError }] = usePostUserMutation();

    const login = async (props: loginInterface) => {
        const response: any = await makeRequest(props);
        if (response?.data?.email) {
            dispatch(setLogin(response.data.email));
            navigate('/landing');
        }
    };

    const logout = async () => {
        const response: any = await makeRequest({})
        if (response?.data){
            dispatch(setLogout());
            navigate('/auth/login');
        }
    }

    return { login, logout, isError };
};
