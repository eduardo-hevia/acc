import { useGetUserQuery, useGetCommentsQuery } from "../../../../data/store/apis"

export const useCaseProfile = (userId: number) =>{
    const { data: comments, isSuccess: commentsSuccess } = useGetCommentsQuery(userId)
    const { data: user, isSuccess: userSuccess } = useGetUserQuery(userId)

    return { comments, user, isSuccess: commentsSuccess && userSuccess }
}