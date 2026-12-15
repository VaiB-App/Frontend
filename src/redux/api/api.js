import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { server } from "../../constants/config";

const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: `${server}/api/v1/` }),
  tagTypes: ["Chat", "User", "Message", "CallLog"],

  endpoints: (builder) => ({
    myChats: builder.query({
      query: () => ({
        url: "chat/my",
        credentials: "include",
      }),
      providesTags: ["Chat"],
    }),

    searchUser: builder.query({
      query: (name) => ({
        url: `user/search?name=${encodeURIComponent(name)}`,
        credentials: "include",
      }),
      providesTags: ["User"],
    }),

    sendFriendRequest: builder.mutation({
      query: (data) => ({
        url: "user/sendrequest",
        method: "PUT",
        credentials: "include",
        body: data,
      }),
      invalidatesTags: ["User", "Chat"],
    }),

    getNotifications: builder.query({
      query: () => ({
        url: `user/notifications`,
        credentials: "include",
      }),
      keepUnusedDataFor: 0,
    }),

    acceptFriendRequest: builder.mutation({
      query: (data) => ({
        url: "user/acceptrequest",
        method: "PUT",
        credentials: "include",
        body: data,
      }),
      invalidatesTags: ["Chat"],
    }),

    chatDetails: builder.query({
      query: ({ chatId, populate = false }) => {
        let url = `chat/${chatId}`;
        if (populate) url += "?populate=true";

        return {
          url,
          credentials: "include",
        };
      },
      providesTags: ["Chat"],
    }),

    getMessages: builder.query({
      query: ({ chatId, page }) => ({
        url: `chat/message/${chatId}?page=${page}`,
        credentials: "include",
      }),
      keepUnusedDataFor: 0,
    }),

    getCallLogs: builder.query({
      query: ({ chatId }) => ({
        url: `chat/call-logs/${chatId}`,
        credentials: "include",
      }),
      providesTags: ["CallLog"],
    }),

    updateMyProfile: builder.mutation({
      query: (formData) => ({
        url: "user/me",
        method: "PUT",
        credentials: "include",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),

    submitUserReport: builder.mutation({
      query: (body) => ({
        url: "user/report",
        method: "POST",
        credentials: "include",
        body,
      }),
    }),

    sendAttachments: builder.mutation({
      query: (data) => ({
        url: "chat/message",
        method: "POST",
        credentials: "include",
        body: data,
      }),
    }),

    deleteMessage: builder.mutation({
      query: ({ messageId, chatId, senderId, content, createdAt }) => ({
        url: `chat/message/${messageId}`,
        method: "DELETE",
        credentials: "include",
        body: { chatId, senderId, content, createdAt },
      }),
    }),

    myGroups: builder.query({
      query: () => ({
        url: "chat/my/groups",
        credentials: "include",
      }),
      providesTags: ["Chat"],
    }),

    availableFriends: builder.query({
      query: (chatId) => {
        let url = `user/friends`;
        if (chatId) url += `?chatId=${chatId}`;

        return {
          url,
          credentials: "include",
        };
      },
      providesTags: ["Chat"],
    }),

    newGroup: builder.mutation({
      query: ({ name, members }) => ({
        url: "chat/new",
        method: "POST",
        credentials: "include",
        body: { name, members },
      }),
      invalidatesTags: ["Chat"],
    }),

    renameGroup: builder.mutation({
      query: ({ chatId, name }) => ({
        url: `chat/${chatId}`,
        method: "PUT",
        credentials: "include",
        body: { name },
      }),
      invalidatesTags: ["Chat"],
    }),

    removeGroupMember: builder.mutation({
      query: ({ chatId, userId }) => ({
        url: `chat/removemember`,
        method: "PUT",
        credentials: "include",
        body: { chatId, userId },
      }),
      invalidatesTags: ["Chat"],
    }),

    addGroupMembers: builder.mutation({
      query: ({ members, chatId }) => ({
        url: `chat/addmembers`,
        method: "PUT",
        credentials: "include",
        body: { members, chatId },
      }),
      invalidatesTags: ["Chat"],
    }),

    deleteChat: builder.mutation({
      query: (chatId) => ({
        url: `chat/${chatId}`,
        method: "DELETE",
        credentials: "include",
      }),
      invalidatesTags: ["Chat"],
    }),

    unfriendUser: builder.mutation({
      query: (chatId) => ({
        url: `chat/${chatId}/unfriend`,
        method: "DELETE",
        credentials: "include",
      }),
      invalidatesTags: ["Chat", "User"],
    }),


    leaveGroup: builder.mutation({
      query: (chatId) => ({
        url: `chat/leave/${chatId}`,
        method: "DELETE",
        credentials: "include",
      }),
      invalidatesTags: ["Chat"],
    }),


// Block user mutation
blockUser: builder.mutation({
  query: (data) => ({
    url: `/user/block/${data.userId}`,
    method: 'POST',
    credentials: 'include',
  }),
  invalidatesTags: ['User', 'Chat'],
}),

// Unblock user mutation
unblockUser: builder.mutation({
  query: (data) => ({
    url: `/user/unblock/${data.userId}`,
    method: 'POST',
    credentials: 'include',
  }),
  invalidatesTags: ['User', 'Chat'],
}),

// Get blocked users query
getBlockedUsers: builder.query({
  query: () => ({
    url: '/user/blocked',
    method: 'GET',
    credentials: 'include',
  }),
  transformResponse: (response) => response.blockedUsers || [],
  providesTags: ['User'],
}),
    unblockUser: builder.mutation({
      query: (userId) => ({
        url: `user/unblock/${userId}`,
        method: "POST",
        credentials: "include",
      }),
      invalidatesTags: ["User"],
    }),
}),
});

export default api;
export const {
  useMyChatsQuery,
  useLazySearchUserQuery,
  useSendFriendRequestMutation,
  useGetNotificationsQuery,
  useAcceptFriendRequestMutation,
  useChatDetailsQuery,
  useGetMessagesQuery,
  useGetCallLogsQuery,
  useUpdateMyProfileMutation,
  useSubmitUserReportMutation,
  useSendAttachmentsMutation,
  useDeleteMessageMutation,
  useMyGroupsQuery,
  useAvailableFriendsQuery,
  useNewGroupMutation,
  useRenameGroupMutation,
  useRemoveGroupMemberMutation,
  useAddGroupMembersMutation,
  useDeleteChatMutation,
  useUnfriendUserMutation,
  useLeaveGroupMutation,
  useBlockUserMutation,
  useUnblockUserMutation,
  useGetBlockedUsersQuery,
 
} = api;
