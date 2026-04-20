import 'isomorphic-fetch';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'user',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (id) => `users/${id}`,
    }),
    getComments: builder.query({
      query: (id) => `users/${id}/comments`
    }),
    postUser: builder.mutation({
      query: (postData) => ({
        url: 'users',
        method: 'POST',
        body: postData
      })
    })
  }),
});

export const { useGetUserQuery, useGetCommentsQuery, usePostUserMutation } = userApi


