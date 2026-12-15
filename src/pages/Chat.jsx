
// // "use client"

// // import { Fragment, useCallback, useEffect, useRef, useState } from "react"
// // import AppLayout from "../components/layout/AppLayout"

// // import { IconButton, Skeleton, Stack } from "@mui/material"
// // import { grayColor } from "../constants/color"
// // import { AttachFile as AttachFileIcon, Send as SendIcon } from "@mui/icons-material"
// // import { InputBox } from "../components/styles/StyledComponents"
// // import FileMenu from "../components/dialogs/FileMenu"
// // import MessageComponent from "../components/shared/MessageComponent"
// // import InappropriateMessageDialog from "../components/dialogs/InappropriateMessageDialog"
// // import SpamMessageAlert from "../components/dialogs/SpamMessageAlert"
// // import BlockedMessageAlert from "../components/dialogs/BlockedMessageAlert"
// // import { getSocket } from "../socket"
// // import {
// //   ALERT,
// //   CHAT_JOINED,
// //   CHAT_LEAVED,
// //   NEW_MESSAGE,
// //   START_TYPING,
// //   STOP_TYPING,
// //   INAPPROPRIATE_MESSAGE,
// //   MESSAGE_BLOCKED,
// //   SPAM_DETECTED,
// //   BLOCK_USER,
// //   REPLY_MESSAGE,
// //   USER_BLOCKED,
// //   MESSAGE_FROM_BLOCKED_USER,
// // } from "../constants/events"
// // import UserActions from "../components/UserActions"
// // import BlockedUsersList from "../components/BlockedUsersList"
// // import ZegoCallModal from "../components/ZegoCallModal"
// // import ReplyPreview from "../components/ReplyPreview"
// // import { useChatDetailsQuery, useGetMessagesQuery } from "../redux/api/api"
// // import { useErrors, useSocketEvents } from "../hooks/hook"
// // import { useInfiniteScrollTop } from "6pp"
// // import { useDispatch } from "react-redux"
// // import { setIsFileMenu } from "../redux/reducers/misc"
// // import { removeNewMessagesAlert } from "../redux/reducers/chat"
// // import { TypingLoader } from "../components/layout/Loaders"
// // import { useNavigate } from "react-router-dom"
// // import background from "./Wallpaper.jpeg"
// // import "../components/shared/MessageComponent.css"
// // import { Block as BlockIcon } from "@mui/icons-material"

// // // ZEGOCLOUD configuration - replace with your actual credentials
// // const ZEGO_APP_ID = 1387720586 // Replace with your ZEGO AppID
// // const ZEGO_SERVER_SECRET = "21cbe217d360e26d76587ce864eae6e1" // Replace with your ZEGO ServerSecret

// // const Chat = ({ chatId, user }) => {
// //   const socket = getSocket()
// //   const dispatch = useDispatch()
// //   const navigate = useNavigate()

// //   const containerRef = useRef(null)
// //   const bottomRef = useRef(null)

// //   const [message, setMessage] = useState("")
// //   const [messages, setMessages] = useState([])
// //   const [page, setPage] = useState(1)
// //   const [fileMenuAnchor, setFileMenuAnchor] = useState(null)

// //   // Reply state
// //   const [replyTo, setReplyTo] = useState(null)

// //   const [IamTyping, setIamTyping] = useState(false)
// //   const [userTyping, setUserTyping] = useState(false)
// //   const typingTimeout = useRef(null)
// //   const [initialLoadComplete, setInitialLoadComplete] = useState(false)

// //   // Blocked users state
// //   const [blockedUsers, setBlockedUsers] = useState([])
// //   const [blockedUsersDialogOpen, setBlockedUsersDialogOpen] = useState(false)

// //   // Call related states with ZEGOCLOUD
// //   const [isCallActive, setIsCallActive] = useState(false)
// //   const [isVideoCall, setIsVideoCall] = useState(false)
// //   const [callRoomId, setCallRoomId] = useState("")

// //   // Inappropriate message dialog state
// //   const [inappropriateMessage, setInappropriateMessage] = useState(null)
// //   const [dialogOpen, setDialogOpen] = useState(false)

// //   // Spam message alert state
// //   const [spamMessage, setSpamMessage] = useState(null)
// //   const [spamAlertOpen, setSpamAlertOpen] = useState(false)

// //   // Blocked message alert state
// //   const [blockedMessageAlert, setBlockedMessageAlert] = useState(false)
// //   const [blockedMessage, setBlockedMessage] = useState("")

// //   const chatDetails = useChatDetailsQuery({ chatId, skip: !chatId })

// //   const oldMessagesChunk = useGetMessagesQuery({ chatId, page })

// //   const { data: oldMessages, setData: setOldMessages } = useInfiniteScrollTop(
// //     containerRef,
// //     oldMessagesChunk.data?.totalPages,
// //     page,
// //     setPage,
// //     oldMessagesChunk.data?.messages,
// //   )

// //   const errors = [
// //     { isError: chatDetails.isError, error: chatDetails.error },
// //     { isError: oldMessagesChunk.isError, error: oldMessagesChunk.error },
// //   ]

// //   const members = chatDetails?.data?.chat?.members

// //   // Handle voice call with ZEGOCLOUD
// //   const handleVoiceCall = () => {
// //     if (!members) return

// //     // Generate a unique room ID for the call
// //     const roomId = `call_${chatId}_${Date.now()}`
// //     setCallRoomId(roomId)
// //     setIsVideoCall(false)
// //     setIsCallActive(true)

// //     // Find the recipient (the other user in the chat)
// //     const recipient = members.find((m) => m._id !== user._id)

// //     // Notify the recipient about the call
// //     socket.emit("zego-call-request", {
// //       to: recipient._id,
// //       from: user._id,
// //       fromName: user.name,
// //       roomId,
// //       isVideo: false,
// //       chatId,
// //     })
// //   }

// //   // Handle video call with ZEGOCLOUD
// //   const handleVideoCall = () => {
// //     if (!members) return

// //     // Generate a unique room ID for the call
// //     const roomId = `call_${chatId}_${Date.now()}`
// //     setCallRoomId(roomId)
// //     setIsVideoCall(true)
// //     setIsCallActive(true)

// //     // Find the recipient (the other user in the chat)
// //     const recipient = members.find((m) => m._id !== user._id)

// //     // Notify the recipient about the call
// //     socket.emit("zego-call-request", {
// //       to: recipient._id,
// //       from: user._id,
// //       fromName: user.name,
// //       roomId,
// //       isVideo: true,
// //       chatId,
// //     })
// //   }

// //   // Handle end call
// //   const handleEndCall = () => {
// //     // Notify the other user that the call has ended
// //     if (members && callRoomId) {
// //       const recipient = members.find((m) => m._id == user._id)
// //       if (recipient) {
// //         socket.emit("zego-call-ended", {
// //           to: recipient._id,
// //           roomId: callRoomId, // send BEFORE resetting it
// //         })
// //       }
// //     }
  
// //     // Reset state AFTER notifying
// //     setIsCallActive(false)
// //     setCallRoomId("")
// //   }
  
  
// //   // Open blocked users dialog
// //   const handleOpenBlockedUsers = () => {
// //     setBlockedUsersDialogOpen(true)
// //   }

// //   // Close blocked users dialog
// //   const handleCloseBlockedUsers = () => {
// //     setBlockedUsersDialogOpen(false)
// //   }

// //   const messageOnChange = (e) => {
// //     setMessage(e.target.value)

// //     if (!IamTyping) {
// //       socket.emit(START_TYPING, { members, chatId })
// //       setIamTyping(true)
// //     }

// //     if (typingTimeout.current) clearTimeout(typingTimeout.current)

// //     typingTimeout.current = setTimeout(() => {
// //       socket.emit(STOP_TYPING, { members, chatId })
// //       setIamTyping(false)
// //     }, [2000])
// //   }

// //   const handleFileOpen = (e) => {
// //     dispatch(setIsFileMenu(true))
// //     setFileMenuAnchor(e.currentTarget)
// //   }

// //   // Handle reply to message
// //   const handleReplyToMessage = (messageToReply) => {
// //     setReplyTo(messageToReply)
// //   }

// //   // Cancel reply
// //   const handleCancelReply = () => {
// //     setReplyTo(null)
// //   }

// //   const submitHandler = (e) => {
// //     e.preventDefault()

// //     if (!message.trim()) return

// //     // Check if this is a reply
// //     if (replyTo) {
// //       // Emit reply message event
// //       socket.emit(REPLY_MESSAGE, {
// //         chatId,
// //         members,
// //         message,
// //         replyToId: replyTo._id,
// //         replyToSender: replyTo.sender,
// //         replyToContent: replyTo.content,
// //       })

// //       // Clear reply state
// //       setReplyTo(null)
// //     } else {
// //       // Regular message
// //       socket.emit(NEW_MESSAGE, { chatId, members, message })
// //     }

// //     setMessage("")
// //   }

// //   const handleDialogClose = ({ blocked }) => {
// //     setDialogOpen(false)

// //     if (blocked && inappropriateMessage) {
// //       // Send block user request
// //       socket.emit(BLOCK_USER, { userId: inappropriateMessage.sender._id })
// //     }

// //     setInappropriateMessage(null)
// //   }
  

// //   // Handle spam alert close
// //   const handleSpamAlertClose = ({ blocked }) => {
// //     setSpamAlertOpen(false)

// //     if (blocked && spamMessage) {
// //       // Send block user request
// //       socket.emit(BLOCK_USER, { userId: spamMessage.sender._id })
// //     }

// //     setSpamMessage(null)
// //   }

// //   const handleBlockedAlertClose = () => {
// //     setBlockedMessageAlert(false)
// //   }

// //   // Add ZEGOCLOUD call-related socket event handlers
// //   useEffect(() => {
// //     // Incoming call request
// //     socket.on("zego-call-request", (data) => {
// //       // If already in a call, automatically reject
// //       if (isCallActive) {
// //         socket.emit("zego-call-rejected", {
// //           to: data.from,
// //           roomId: data.roomId,
// //         })
// //         return
// //       }

// //       // Show incoming call UI (you'll need to implement this)
// //       // For now, we'll auto-accept the call
// //       setCallRoomId(data.roomId)
// //       setIsVideoCall(data.isVideo)
// //       setIsCallActive(true)

// //       // Notify caller that call was accepted
// //       socket.emit("zego-call-accepted", {
// //         to: data.from,
// //         roomId: data.roomId,
// //       })
// //     })

// //     // Call accepted
// //     socket.on("zego-call-accepted", (data) => {
// //       // Call was accepted, continue with the call
// //       console.log("Call accepted", data)
// //       // The call UI should already be showing
// //     })

// //     // Call rejected
// //     socket.on("zego-call-rejected", (data) => {
// //       // Call was rejected, close the call UI
// //       setIsCallActive(false)
// //       setCallRoomId("")
// //       // Show rejection notification
// //       alert("Call was rejected")
// //     })

// //     // Call ended
// //     socket.on("zego-call-ended", (data) => {
// //       setIsCallActive(false)
// //       setCallRoomId("")
// //       // Show call ended notification if needed
// //     })

// //     // Add inappropriate message detection listener
// //     socket.on(INAPPROPRIATE_MESSAGE, (data) => {
// //       if (data.chatId !== chatId) return

// //       setInappropriateMessage({
// //         content: data.message.content,
// //         sender: data.message.sender,
// //       })
// //       setDialogOpen(true)
// //     })

// //     // Add blocked message listener
// //     socket.on(MESSAGE_BLOCKED, (data) => {
// //       setBlockedMessage(data.message)
// //       setBlockedMessageAlert(true)
// //     })

// //     // Add message from blocked user listener
// //     socket.on(MESSAGE_FROM_BLOCKED_USER, (data) => {
// //       // Optionally show notification that a blocked user tried to message
// //       console.log("Blocked user tried to send message:", data)
// //     })

// //     // Add user blocked listener
// //     socket.on(USER_BLOCKED, (data) => {
// //       // Update blocked users list
// //       setBlockedUsers((prev) => [...prev, data.blockedUser])

// //       // Show notification that user was blocked
// //       alert(`${data.blockedUser.name} has been blocked`)
// //     })


// //     // Add spam detection listener
// //     socket.on(SPAM_DETECTED, (data) => {
// //       if (data.chatId !== chatId) return

// //       setSpamMessage({
// //         content: data.message.content,
// //         sender: data.message.sender,
// //       })
// //       setSpamAlertOpen(true)
// //     })

// //     // Add blocked message listener
// //     socket.on(MESSAGE_BLOCKED, (data) => {
// //       setBlockedMessage(data.message)
// //       setBlockedMessageAlert(true)
// //     })

// //     // Add message from blocked user listener
// //     socket.on(MESSAGE_FROM_BLOCKED_USER, (data) => {
// //       // Optionally show notification that a blocked user tried to message
// //       console.log("Blocked user tried to send message:", data)
// //     })

// //     // Add user blocked listener
// //     socket.on(USER_BLOCKED, (data) => {
// //       // Update blocked users list
// //       setBlockedUsers((prev) => [...prev, data.blockedUser])

// //       // Show notification that user was blocked
// //       alert(`${data.blockedUser.name} has been blocked`)
// //     })

// //     return () => {
// //       socket.off("zego-call-request")
// //       socket.off("zego-call-accepted")
// //       socket.off("zego-call-rejected")
// //       socket.off("zego-call-ended")
// //       socket.off(INAPPROPRIATE_MESSAGE)
// //       socket.off(SPAM_DETECTED)
// //       socket.off(MESSAGE_BLOCKED)
// //       socket.off(MESSAGE_FROM_BLOCKED_USER)
// //       socket.off(USER_BLOCKED)
// //     }
// //   }, [chatId, socket, isCallActive])

// //   useEffect(() => {
// //     socket.emit(CHAT_JOINED, { userId: user._id, members })
// //     dispatch(removeNewMessagesAlert(chatId))

// //     // Add this: Scroll to the bottom when opening a new chat to show recent messages
// //     setTimeout(() => {
// //       if (bottomRef.current) {
// //         bottomRef.current.scrollIntoView({ behavior: "auto" })
// //       }
// //     }, 100)

// //     return () => {
// //       setMessages([])
// //       setMessage("")
// //       setOldMessages([])
// //       setPage(1)
// //       setReplyTo(null)
// //       socket.emit(CHAT_LEAVED, { userId: user._id, members })
// //     }
// //   }, [chatId])

// //   useEffect(() => {
// //     if (bottomRef.current) {
// //       bottomRef.current.scrollIntoView({ behavior: "smooth" })
// //     }
// //   }, [messages])

// //   useEffect(() => {
// //     if (chatDetails.isError) return navigate("/")
// //   }, [chatDetails.isError])

// //   const newMessagesListener = useCallback(
// //     (data) => {
// //       if (data.chatId !== chatId) return

// //       // Check if message already exists to prevent duplicates
// //       setMessages((prev) => {
// //         const messageExists = prev.some((msg) => msg._id === data.message._id)
// //         if (messageExists) return prev
// //         return [...prev, data.message]
// //       })

// //       // Auto-scroll to bottom when new message arrives
// //       setTimeout(() => {
// //         if (bottomRef.current) {
// //           bottomRef.current.scrollIntoView({ behavior: "smooth" })
// //         }
// //       }, 100)
// //     },
// //     [chatId],
// //   )

// //   // Add auto-refresh functionality to periodically check for new messages
// //   useEffect(() => {
// //     const refreshInterval = setInterval(() => {
// //       // Refresh messages from MongoDB
// //       if (chatId) {
// //         // Fetch latest messages
// //         socket.emit("get-latest-messages", { chatId })
// //       }
// //     }, 100) // Check every 5 seconds

// //     // Set up listener for latest messages response
// //     socket.on("latest-messages-response", (data) => {
// //       if (data.chatId !== chatId) return

// //       // Update messages if there are new ones
// //       if (data.messages && data.messages.length > 0) {
// //         // Merge new messages with existing ones, avoiding duplicates
// //         setMessages((prevMessages) => {
// //           const existingIds = new Set(prevMessages.map((msg) => msg._id))
// //           const newMessages = data.messages.filter((msg) => !existingIds.has(msg._id))

// //           if (newMessages.length > 0) {
// //             return [...prevMessages, ...newMessages]
// //           }
// //           return prevMessages
// //         })
// //       }
// //     })

// //     return () => {
// //       clearInterval(refreshInterval)
// //       socket.off("latest-messages-response")
// //     }
// //   }, [chatId, socket])

// //   // Reply message listener
// //   const replyMessageListener = useCallback(
// //     (data) => {
// //       if (data.chatId !== chatId) return

// //       // Check if message already exists to prevent duplicates
// //       setMessages((prev) => {
// //         const messageExists = prev.some((msg) => msg._id === data.message._id)
// //         if (messageExists) return prev
// //         return [...prev, data.message]
// //       })

// //       // Auto-scroll to bottom when new reply arrives
// //       setTimeout(() => {
// //         if (bottomRef.current) {
// //           bottomRef.current.scrollIntoView({ behavior: "smooth" })
// //         }
// //       }, 100)
// //     },
// //     [chatId],
// //   )

// //   useEffect(() => {
// //     if (oldMessagesChunk.data?.messages && !initialLoadComplete) {
// //       setInitialLoadComplete(true)

// //       // After initial messages are loaded, scroll to bottom to show most recent
// //       setTimeout(() => {
// //         if (bottomRef.current) {
// //           bottomRef.current.scrollIntoView({ behavior: "auto" })
// //         }
// //       }, 100)
// //     }
// //   }, [oldMessagesChunk.data?.messages])

// //   const startTypingListener = useCallback(
// //     (data) => {
// //       if (data.chatId !== chatId) return
// //       setUserTyping(true)
// //     },
// //     [chatId],
// //   )

// //   const stopTypingListener = useCallback(
// //     (data) => {
// //       if (data.chatId !== chatId) return
// //       setUserTyping(false)
// //     },
// //     [chatId],
// //   )

// //   const alertListener = useCallback(
// //     (data) => {
// //       if (data.chatId !== chatId) return
// //       const messageForAlert = {
// //         content: data.message,
// //         sender: {
// //           _id: "djasdhajksdhasdsadasdas",
// //           name: "Admin",
// //         },
// //         chat: chatId,
// //         createdAt: new Date().toISOString(),
// //       }

// //       setMessages((prev) => [...prev, messageForAlert])
// //     },
// //     [chatId],
// //   )

// //   const eventHandler = {
// //     [ALERT]: alertListener,
// //     [NEW_MESSAGE]: newMessagesListener,
// //     [REPLY_MESSAGE]: replyMessageListener,
// //     [START_TYPING]: startTypingListener,
// //     [STOP_TYPING]: stopTypingListener,
// //   }

// //   useSocketEvents(socket, eventHandler)

// //   useErrors(errors)

// //   const allMessages = [...oldMessages, ...messages]

// //   // Process messages to include reply references
// //   const processedMessages = allMessages.map((message) => {
// //     if (message.replyTo) {
// //       // Find the message being replied to
// //       const replyToMessage = allMessages.find((m) => m._id === message.replyTo)
// //       if (replyToMessage) {
// //         return {
// //           ...message,
// //           replyToMessage,
// //         }
// //       }
// //     }
// //     return message
// //   })

// //   return chatDetails.isLoading ? (
// //     <Skeleton />
// //   ) : (
// //     <Fragment>
// //       <Stack
// //         ref={containerRef}
// //         boxSizing={"border-box"}
// //         padding={"1rem"}
// //         spacing={"1rem"}
// //         bgcolor={grayColor}
// //         height={"92.3vh"}
// //         sx={{
// //           backgroundImage: `url(${background})`,
// //           backgroundSize: "cover",
// //           overflowX: "hidden",
// //           overflowY: "auto",
// //           position: "relative",
// //         }}
// //       >
// //         <div
// //           style={{
// //             display: "flex",
// //             justifyContent: "space-between",
// //             alignItems: "center",
// //             position: "sticky",
// //             top: 0,
// //             zIndex: 10,
// //             backgroundColor: "rgba(0,0,0,0.5)",
// //             borderRadius: "10px",
// //             padding: "8px 16px",
// //           }}
// //         >
// //           <div>{/* You can add chat title or other info here */}</div>
// //           <div style={{ display: "flex", gap: "8px" }}>
// //             <IconButton onClick={handleOpenBlockedUsers} sx={{ color: "white" }} title="Blocked Users">
// //               <BlockIcon />
// //             </IconButton>
// //             <UserActions
// //               chatId={chatId}
// //               members={members}
// //               user={user}
// //               onVoiceCall={handleVoiceCall}
// //               onVideoCall={handleVideoCall}
// //             />
// //           </div>
// //         </div>

// //         <Stack
// //           height="90%"
// //           sx={{
// //             overflowX: "hidden",
// //             overflowY: "auto",
// //           }}
// //         >
// //           {processedMessages.map((message) => (
// //             <div key={message._id} className="message-container">
// //               <MessageComponent message={message} user={user} onReply={handleReplyToMessage} />
// //             </div>
// //           ))}

// //           {userTyping && <TypingLoader color="white" />}

// //           <div ref={bottomRef} />
// //         </Stack>

// //         <form
// //           style={{
// //             height: "10%",
// //           }}
// //           onSubmit={submitHandler}
// //         >
// //           <Stack
// //             direction={"column"}
// //             sx={{
// //               backdropFilter: "blur(10px)",
// //               backgroundColor: "rgba(255, 255, 255, 0.3)",
// //               borderRadius: replyTo ? "10px" : "50px",
// //               padding: "0.5rem",
// //             }}
// //           >
// //             {/* Reply preview */}
// //             {replyTo && <ReplyPreview replyMessage={replyTo} onCancelReply={handleCancelReply} />}

// //             <Stack direction={"row"} height={"100%"} padding={"0.5rem"} alignItems={"center"} position={"relative"}>
// //               <IconButton
// //                 sx={{
// //                   position: "absolute",
// //                   left: "1rem",
// //                   rotate: "30deg",
// //                 }}
// //                 onClick={handleFileOpen}
// //               >
// //                 <AttachFileIcon />
// //               </IconButton>

// //               <InputBox
// //                 placeholder={replyTo ? `Reply to ${replyTo.sender.name}...` : "Type Message Here..."}
// //                 value={message}
// //                 onChange={messageOnChange}
// //                 sx={{
// //                   backgroundColor: "rgba(255, 255, 255, 0.5)",
// //                   height: "2.5rem",
// //                 }}
// //               />

// //               <IconButton
// //                 type="submit"
// //                 sx={{
// //                   color: "white",
// //                   marginLeft: "1rem",
// //                   padding: "0.5rem",
// //                 }}
// //               >
// //                 <SendIcon />
// //               </IconButton>
// //             </Stack>
// //           </Stack>
// //         </form>

// //         {/* ZEGOCLOUD Call Modal */}
// //         {isCallActive && (
// //           <ZegoCallModal
// //             open={isCallActive}
// //             onClose={handleEndCall}
// //             isVideo={isVideoCall}
// //             roomID={callRoomId}
// //             userID={user._id}
// //             userName={user.name}
// //             appID={ZEGO_APP_ID}
// //             serverSecret={ZEGO_SERVER_SECRET}
// //           />
// //         )}

// //         {/* Blocked Users List Dialog */}
// //         <BlockedUsersList open={blockedUsersDialogOpen} onClose={handleCloseBlockedUsers} />
// //       </Stack>
// //       <FileMenu anchorE1={fileMenuAnchor} chatId={chatId} />

// //       {/* Inappropriate Message Dialog */}
// //       {inappropriateMessage && (
// //         <InappropriateMessageDialog
// //           open={dialogOpen}
// //           onClose={handleDialogClose}
// //           message={inappropriateMessage.content}
// //           sender={inappropriateMessage.sender}
// //         />
// //       )}

// //       {/* Spam Message Alert */}
// //       {spamMessage && (
// //         <SpamMessageAlert
// //           open={spamAlertOpen}
// //           onClose={handleSpamAlertClose}
// //           message={spamMessage.content}
// //           sender={spamMessage.sender}
// //         />
// //       )}

// //       <BlockedMessageAlert open={blockedMessageAlert} message={blockedMessage} onClose={handleBlockedAlertClose} />
// //     </Fragment>
// //   )
// // }

// // export default AppLayout()(Chat)


// "use client"

// import { Fragment, useCallback, useEffect, useRef, useState } from "react"
// import { Stack, Skeleton, IconButton } from "@mui/material"
// import { Send as SendIcon, AttachFile as AttachFileIcon } from "@mui/icons-material"
// import { InputBox } from "@/components/styles/StyledComponents"
// import FileMenu from "@/components/dialogs/FileMenu"
// import MessageComponent from "@/components/shared/MessageComponent"
// import { getSocket } from "@/socket"
// import {
//   ALERT,
//   CHAT_JOINED,
//   CHAT_LEAVED,
//   NEW_MESSAGE,
//   START_TYPING,
//   STOP_TYPING,
//   INAPPROPRIATE_MESSAGE,
//   MESSAGE_BLOCKED,
//   SPAM_DETECTED,
//   BLOCK_USER,
//   REPLY_MESSAGE,
//   USER_BLOCKED,
//   MESSAGE_FROM_BLOCKED_USER,
// } from "@/constants/events"
// import BlockedUsersList from "@/components/BlockedUsersList"
// import { TypingLoader } from "@/components/layout/Loaders"
// import { useRouter, useParams } from "next/navigation"
// import { useDispatch } from "react-redux"
// import { setIsFileMenu } from "@/redux/reducers/misc"
// import { removeNewMessagesAlert } from "@/redux/reducers/chat"
// import { useInfiniteScrollTop } from "6pp"
// import { useChatDetailsQuery, useGetMessagesQuery } from "@/redux/api/api"
// import { useErrors, useSocketEvents } from "@/hooks/hook"
// import AppLayout from "@/components/layout/AppLayout"
// import InappropriateMessageDialog from "@/components/dialogs/InappropriateMessageDialog"
// import SpamMessageAlert from "@/components/dialogs/SpamMessageAlert"
// import BlockedMessageAlert from "@/components/dialogs/BlockedMessageAlert"
// import ReplyPreview from "@/components/ReplyPreview"

// // New imports
// import ChatHeader from "@/components/ChatHeader"
// import ZegoCallModal from "@/components/ZegoCallModal"
// import IncomingCallDialog from "@/components/IncomingCallDialog"

// // ZEGOCLOUD configuration - replace with your actual credentials
// const ZEGO_APP_ID = 1387720586 // Replace with your ZEGO AppID
// const ZEGO_SERVER_SECRET = "21cbe217d360e26d76587ce864eae6e1" // Replace with your ZEGO ServerSecret

// const Chat = () => {
//   const socket = getSocket()
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const params = useParams()
//   const chatId = params.chatId

//   const containerRef = useRef(null)
//   const bottomRef = useRef(null)

//   const [message, setMessage] = useState("")
//   const [messages, setMessages] = useState([])
//   const [page, setPage] = useState(1)
//   const [fileMenuAnchor, setFileMenuAnchor] = useState(null)

//   // Reply state
//   const [replyTo, setReplyTo] = useState(null)

//   const [IamTyping, setIamTyping] = useState(false)
//   const [userTyping, setUserTyping] = useState(false)
//   const typingTimeout = useRef(null)
//   const [initialLoadComplete, setInitialLoadComplete] = useState(false)

//   // Blocked users state
//   const [blockedUsers, setBlockedUsers] = useState([])
//   const [blockedUsersDialogOpen, setBlockedUsersDialogOpen] = useState(false)

//   // Call related states with ZEGOCLOUD
//   const [isCallActive, setIsCallActive] = useState(false)
//   const [isVideoCall, setIsVideoCall] = useState(false)
//   const [callRoomId, setCallRoomId] = useState("")

//   // Incoming call states
//   const [incomingCall, setIncomingCall] = useState(false)
//   const [incomingCallData, setIncomingCallData] = useState(null)

//   // Inappropriate message dialog state
//   const [inappropriateMessage, setInappropriateMessage] = useState(null)
//   const [dialogOpen, setDialogOpen] = useState(false)

//   // Spam message alert state
//   const [spamMessage, setSpamMessage] = useState(null)
//   const [spamAlertOpen, setSpamAlertOpen] = useState(false)

//   // Blocked message alert state
//   const [blockedMessageAlert, setBlockedMessageAlert] = useState(false)
//   const [blockedMessage, setBlockedMessage] = useState("")

//   // Get current user from auth context or redux store
//   const user = { _id: "current_user_id", name: "Current User" } // Replace with actual user data

//   const chatDetails = useChatDetailsQuery({ chatId, skip: !chatId })

//   const oldMessagesChunk = useGetMessagesQuery({ chatId, page })

//   const { data: oldMessages, setData: setOldMessages } = useInfiniteScrollTop(
//     containerRef,
//     oldMessagesChunk.data?.totalPages,
//     page,
//     setPage,
//     oldMessagesChunk.data?.messages,
//   )

//   const errors = [
//     { isError: chatDetails.isError, error: chatDetails.error },
//     { isError: oldMessagesChunk.isError, error: oldMessagesChunk.error },
//   ]

//   const members = chatDetails?.data?.chat?.members || []

//   // Find recipient (the other user in the chat)
//   const recipient = members.find((m) => m._id !== user._id) || { _id: "", name: "User" }

//   // Handle voice call with ZEGOCLOUD
//   const handleVoiceCall = () => {
//     if (!members.length) return

//     // Generate a unique room ID for the call
//     const roomId = `call_${chatId}_${Date.now()}`
//     setCallRoomId(roomId)
//     setIsVideoCall(false)
//     setIsCallActive(true)

//     // Notify the recipient about the call
//     socket.emit("zego-call-request", {
//       to: recipient._id,
//       from: user._id,
//       fromName: user.name,
//       roomId,
//       isVideo: false,
//       chatId,
//     })
//   }

//   // Handle video call with ZEGOCLOUD
//   const handleVideoCall = () => {
//     if (!members.length) return

//     // Generate a unique room ID for the call
//     const roomId = `call_${chatId}_${Date.now()}`
//     setCallRoomId(roomId)
//     setIsVideoCall(true)
//     setIsCallActive(true)

//     // Notify the recipient about the call
//     socket.emit("zego-call-request", {
//       to: recipient._id,
//       from: user._id,
//       fromName: user.name,
//       roomId,
//       isVideo: true,
//       chatId,
//     })
//   }

//   // Handle end call
//   const handleEndCall = () => {
//     // Notify the other user that the call has ended
//     if (members.length && callRoomId) {
//       socket.emit("zego-call-ended", {
//         to: recipient._id,
//         roomId: callRoomId,
//       })
//     }

//     // Reset state
//     setIsCallActive(false)
//     setCallRoomId("")
//   }

//   // Handle accepting incoming call
//   const handleAcceptCall = () => {
//     if (!incomingCallData) return

//     setCallRoomId(incomingCallData.roomId)
//     setIsVideoCall(incomingCallData.isVideo)
//     setIsCallActive(true)

//     // Notify caller that call was accepted
//     socket.emit("zego-call-accepted", {
//       to: incomingCallData.from,
//       roomId: incomingCallData.roomId,
//     })

//     // Reset incoming call state
//     setIncomingCall(false)
//     setIncomingCallData(null)
//   }

//   // Handle rejecting incoming call
//   const handleRejectCall = () => {
//     if (!incomingCallData) return

//     // Notify caller that call was rejected
//     socket.emit("zego-call-rejected", {
//       to: incomingCallData.from,
//       roomId: incomingCallData.roomId,
//     })

//     // Reset incoming call state
//     setIncomingCall(false)
//     setIncomingCallData(null)
//   }

//   // Handle block user
//   const handleBlockUser = () => {
//     if (!recipient._id) return

//     // Send block user request
//     socket.emit(BLOCK_USER, { userId: recipient._id })

//     // Update blocked users list
//     setBlockedUsers((prev) => [...prev, recipient])

//     // Show notification
//     alert(`${recipient.name} has been blocked`)
//   }

//   // Open blocked users dialog
//   const handleOpenBlockedUsers = () => {
//     setBlockedUsersDialogOpen(true)
//   }

//   // Close blocked users dialog
//   const handleCloseBlockedUsers = () => {
//     setBlockedUsersDialogOpen(false)
//   }

//   const messageOnChange = (e) => {
//     setMessage(e.target.value)

//     if (!IamTyping) {
//       socket.emit(START_TYPING, { members, chatId })
//       setIamTyping(true)
//     }

//     if (typingTimeout.current) clearTimeout(typingTimeout.current)

//     typingTimeout.current = setTimeout(() => {
//       socket.emit(STOP_TYPING, { members, chatId })
//       setIamTyping(false)
//     }, [2000])
//   }

//   const handleFileOpen = (e) => {
//     dispatch(setIsFileMenu(true))
//     setFileMenuAnchor(e.currentTarget)
//   }

//   // Handle reply to message
//   const handleReplyToMessage = (messageToReply) => {
//     setReplyTo(messageToReply)
//   }

//   // Cancel reply
//   const handleCancelReply = () => {
//     setReplyTo(null)
//   }

//   const submitHandler = (e) => {
//     e.preventDefault()

//     if (!message.trim()) return

//     // Check if this is a reply
//     if (replyTo) {
//       // Emit reply message event
//       socket.emit(REPLY_MESSAGE, {
//         chatId,
//         members,
//         message,
//         replyToId: replyTo._id,
//         replyToSender: replyTo.sender,
//         replyToContent: replyTo.content,
//       })

//       // Clear reply state
//       setReplyTo(null)
//     } else {
//       // Regular message
//       socket.emit(NEW_MESSAGE, { chatId, members, message })
//     }

//     setMessage("")
//   }

//   const handleDialogClose = ({ blocked }) => {
//     setDialogOpen(false)

//     if (blocked && inappropriateMessage) {
//       // Send block user request
//       socket.emit(BLOCK_USER, { userId: inappropriateMessage.sender._id })
//     }

//     setInappropriateMessage(null)
//   }

//   // Handle spam alert close
//   const handleSpamAlertClose = ({ blocked }) => {
//     setSpamAlertOpen(false)

//     if (blocked && spamMessage) {
//       // Send block user request
//       socket.emit(BLOCK_USER, { userId: spamMessage.sender._id })
//     }

//     setSpamMessage(null)
//   }

//   const handleBlockedAlertClose = () => {
//     setBlockedMessageAlert(false)
//   }

//   // Add ZEGOCLOUD call-related socket event handlers
//   useEffect(() => {
//     // Incoming call request
//     socket.on("zego-call-request", (data) => {
//       // If already in a call, automatically reject
//       if (isCallActive) {
//         socket.emit("zego-call-rejected", {
//           to: data.from,
//           roomId: data.roomId,
//         })
//         return
//       }

//       // Show incoming call dialog
//       setIncomingCallData({
//         from: data.from,
//         fromName: data.fromName,
//         roomId: data.roomId,
//         isVideo: data.isVideo,
//       })
//       setIncomingCall(true)
//     })

//     // Call accepted
//     socket.on("zego-call-accepted", (data) => {
//       // Call was accepted, continue with the call
//       console.log("Call accepted", data)
//       // The call UI should already be showing
//     })

//     // Call rejected
//     socket.on("zego-call-rejected", (data) => {
//       // Call was rejected, close the call UI
//       setIsCallActive(false)
//       setCallRoomId("")
//       // Show rejection notification
//       alert("Call was rejected")
//     })

//     // Call ended
//     socket.on("zego-call-ended", (data) => {
//       setIsCallActive(false)
//       setCallRoomId("")
//       // Show call ended notification if needed
//     })

//     // Add inappropriate message detection listener
//     socket.on(INAPPROPRIATE_MESSAGE, (data) => {
//       if (data.chatId !== chatId) return

//       setInappropriateMessage({
//         content: data.message.content,
//         sender: data.message.sender,
//       })
//       setDialogOpen(true)
//     })

//     // Add spam detection listener
//     socket.on(SPAM_DETECTED, (data) => {
//       if (data.chatId !== chatId) return

//       setSpamMessage({
//         content: data.message.content,
//         sender: data.message.sender,
//       })
//       setSpamAlertOpen(true)
//     })

//     // Add blocked message listener
//     socket.on(MESSAGE_BLOCKED, (data) => {
//       setBlockedMessage(data.message)
//       setBlockedMessageAlert(true)
//     })

//     // Add message from blocked user listener
//     socket.on(MESSAGE_FROM_BLOCKED_USER, (data) => {
//       // Optionally show notification that a blocked user tried to message
//       console.log("Blocked user tried to send message:", data)
//     })

//     // Add user blocked listener
//     socket.on(USER_BLOCKED, (data) => {
//       // Update blocked users list
//       setBlockedUsers((prev) => [...prev, data.blockedUser])

//       // Show notification that user was blocked
//       alert(`${data.blockedUser.name} has been blocked`)
//     })

//     return () => {
//       socket.off("zego-call-request")
//       socket.off("zego-call-accepted")
//       socket.off("zego-call-rejected")
//       socket.off("zego-call-ended")
//       socket.off(INAPPROPRIATE_MESSAGE)
//       socket.off(SPAM_DETECTED)
//       socket.off(MESSAGE_BLOCKED)
//       socket.off(MESSAGE_FROM_BLOCKED_USER)
//       socket.off(USER_BLOCKED)
//     }
//   }, [chatId, socket, isCallActive])

//   useEffect(() => {
//     socket.emit(CHAT_JOINED, { userId: user._id, members })
//     dispatch(removeNewMessagesAlert(chatId))

//     // Add this: Scroll to the bottom when opening a new chat to show recent messages
//     setTimeout(() => {
//       if (bottomRef.current) {
//         bottomRef.current.scrollIntoView({ behavior: "auto" })
//       }
//     }, 100)

//     return () => {
//       setMessages([])
//       setMessage("")
//       setOldMessages([])
//       setPage(1)
//       setReplyTo(null)
//       socket.emit(CHAT_LEAVED, { userId: user._id, members })
//     }
//   }, [chatId])

//   useEffect(() => {
//     if (bottomRef.current) {
//       bottomRef.current.scrollIntoView({ behavior: "smooth" })
//     }
//   }, [messages])

//   useEffect(() => {
//     if (chatDetails.isError) return router.push("/")
//   }, [chatDetails.isError])

//   const newMessagesListener = useCallback(
//     (data) => {
//       if (chatId !== data.chatId) return

//       // Check if message already exists to prevent duplicates
//       setMessages((prev) => {
//         const messageExists = prev.some((msg) => msg._id === data.message._id)
//         if (messageExists) return prev
//         return [...prev, data.message]
//       })

//       // Auto-scroll to bottom when new message arrives
//       setTimeout(() => {
//         if (bottomRef.current) {
//           bottomRef.current.scrollIntoView({ behavior: "smooth" })
//         }
//       }, 100)
//     },
//     [chatId],
//   )

//   // Add auto-refresh functionality to periodically check for new messages
//   useEffect(() => {
//     const refreshInterval = setInterval(() => {
//       // Refresh messages from MongoDB
//       if (chatId) {
//         // Fetch latest messages
//         socket.emit("get-latest-messages", { chatId })
//       }
//     }, 5000) // Check every 5 seconds

//     // Set up listener for latest messages response
//     socket.on("latest-messages-response", (data) => {
//       if (data.chatId !== chatId) return

//       // Update messages if there are new ones
//       if (data.messages && data.messages.length > 0) {
//         // Merge new messages with existing ones, avoiding duplicates
//         setMessages((prevMessages) => {
//           const existingIds = new Set(prevMessages.map((msg) => msg._id))
//           const newMessages = data.messages.filter((msg) => !existingIds.has(msg._id))

//           if (newMessages.length > 0) {
//             return [...prevMessages, ...newMessages]
//           }
//           return prevMessages
//         })
//       }
//     })

//     return () => {
//       clearInterval(refreshInterval)
//       socket.off("latest-messages-response")
//     }
//   }, [chatId, socket])

//   // Reply message listener
//   const replyMessageListener = useCallback(
//     (data) => {
//       if (chatId !== data.chatId) return

//       // Check if message already exists to prevent duplicates
//       setMessages((prev) => {
//         const messageExists = prev.some((msg) => msg._id === data.message._id)
//         if (messageExists) return prev
//         return [...prev, data.message]
//       })

//       // Auto-scroll to bottom when new reply arrives
//       setTimeout(() => {
//         if (bottomRef.current) {
//           bottomRef.current.scrollIntoView({ behavior: "smooth" })
//         }
//       }, 100)
//     },
//     [chatId],
//   )

//   useEffect(() => {
//     if (oldMessagesChunk.data?.messages && !initialLoadComplete) {
//       setInitialLoadComplete(true)

//       // After initial messages are loaded, scroll to bottom to show most recent
//       setTimeout(() => {
//         if (bottomRef.current) {
//           bottomRef.current.scrollIntoView({ behavior: "auto" })
//         }
//       }, 100)
//     }
//   }, [oldMessagesChunk.data?.messages])

//   const startTypingListener = useCallback(
//     (data) => {
//       if (data.chatId !== chatId) return
//       setUserTyping(true)
//     },
//     [chatId],
//   )
  
  

//   const stopTypingListener = useCallback(
//     (data) => {
//       if (data.chatId !== chatId) return
//       setUserTyping(false)
//     },
//     [chatId],
//   )

//   const alertListener = useCallback(
//     (data) => {
//       if (data.chatId !== chatId) return
//       const messageForAlert = {
//         content: data.message,
//         sender: {
//           _id: "djasdhajksdhasdsadasdas",
//           name: "Admin",
//         },
//         chat: chatId,
//         createdAt: new Date().toISOString(),
//       }

//       setMessages((prev) => [...prev, messageForAlert])
//     },
//     [chatId],
//   )

//   const eventHandler = {
//     [ALERT]: alertListener,
//     [NEW_MESSAGE]: newMessagesListener,
//     [REPLY_MESSAGE]: replyMessageListener,
//     [START_TYPING]: startTypingListener,
//     [STOP_TYPING]: stopTypingListener,
//   }

//   useSocketEvents(socket, eventHandler)

//   useErrors(errors)

//   const allMessages = [...oldMessages, ...messages]

//   // Process messages to include reply references
//   const processedMessages = allMessages.map((message) => {
//     if (message.replyTo) {
//       // Find the message being replied to
//       const replyToMessage = allMessages.find((m) => m._id === message.replyTo)
//       if (replyToMessage) {
//         return {
//           ...message,
//           replyToMessage,
//         }
//       }
//     }
//     return message
//   })

//   return chatDetails.isLoading ? (
//     <Skeleton />
//   ) : (
//     <Fragment>
//       <Stack
//         ref={containerRef}
//         boxSizing={"border-box"}
//         padding={"1rem"}
//         spacing={"1rem"}
//         height={"92.3vh"}
//         sx={{
//           backgroundImage: `url(/images/chat-background.jpg)`,
//           backgroundSize: "cover",
//           overflowX: "hidden",
//           overflowY: "auto",
//           position: "relative",
//         }}
//       >
//         {/* Chat Header with Call Icons */}
//         <ChatHeader
//           recipient={recipient}
//           onVoiceCall={handleVoiceCall}
//           onVideoCall={handleVideoCall}
//           onBlockUser={handleBlockUser}
//         />

//         <Stack
//           height="90%"
//           sx={{
//             overflowX: "hidden",
//             overflowY: "auto",
//           }}
//         >
//           {processedMessages.map((message) => (
//             <div key={message._id} className="message-container">
//               <MessageComponent message={message} user={user} onReply={handleReplyToMessage} />
//             </div>
//           ))}

//           {userTyping && <TypingLoader color="white" />}

//           <div ref={bottomRef} />
//         </Stack>

//         <form
//           style={{
//             height: "10%",
//           }}
//           onSubmit={submitHandler}
//         >
//           <Stack
//             direction={"column"}
//             sx={{
//               backdropFilter: "blur(10px)",
//               backgroundColor: "rgba(255, 255, 255, 0.3)",
//               borderRadius: replyTo ? "10px" : "50px",
//               padding: "0.5rem",
//             }}
//           >
//             {/* Reply preview */}
//             {replyTo && <ReplyPreview replyMessage={replyTo} onCancelReply={handleCancelReply} />}

//             <Stack direction={"row"} height={"100%"} padding={"0.5rem"} alignItems={"center"} position={"relative"}>
//               <IconButton
//                 sx={{
//                   position: "absolute",
//                   left: "1rem",
//                   rotate: "30deg",
//                 }}
//                 onClick={handleFileOpen}
//               >
//                 <AttachFileIcon />
//               </IconButton>

//               <InputBox
//                 placeholder={replyTo ? `Reply to ${replyTo.sender.name}...` : "Type Message Here..."}
//                 value={message}
//                 onChange={messageOnChange}
//                 sx={{
//                   backgroundColor: "rgba(255, 255, 255, 0.5)",
//                   height: "2.5rem",
//                 }}
//               />

//               <IconButton
//                 type="submit"
//                 sx={{
//                   color: "white",
//                   marginLeft: "1rem",
//                   padding: "0.5rem",
//                 }}
//               >
//                 <SendIcon />
//               </IconButton>
//             </Stack>
//           </Stack>
//         </form>

//         {/* ZEGOCLOUD Call Modal */}
//         {isCallActive && (
//           <ZegoCallModal
//             open={isCallActive}
//             onClose={handleEndCall}
//             isVideo={isVideoCall}
//             roomID={callRoomId}
//             userID={user._id}
//             userName={user.name}
//             appID={ZEGO_APP_ID}
//             serverSecret={ZEGO_SERVER_SECRET}
//           />
//         )}

//         {/* Incoming Call Dialog */}
//         {incomingCall && incomingCallData && (
//           <IncomingCallDialog
//             open={incomingCall}
//             caller={{
//               _id: incomingCallData.from,
//               name: incomingCallData.fromName,
//             }}
//             isVideo={incomingCallData.isVideo}
//             onAccept={handleAcceptCall}
//             onReject={handleRejectCall}
//           />
//         )}

//         {/* Blocked Users List Dialog */}
//         <BlockedUsersList open={blockedUsersDialogOpen} onClose={handleCloseBlockedUsers} />
//       </Stack>
//       <FileMenu anchorE1={fileMenuAnchor} chatId={chatId} />

//       {/* Inappropriate Message Dialog */}
//       {inappropriateMessage && (
//         <InappropriateMessageDialog
//           open={dialogOpen}
//           onClose={handleDialogClose}
//           message={inappropriateMessage.content}
//           sender={inappropriateMessage.sender}
//         />
//       )}

//       {/* Spam Message Alert */}
//       {spamMessage && (
//         <SpamMessageAlert
//           open={spamAlertOpen}
//           onClose={handleSpamAlertClose}
//           message={spamMessage.content}
//           sender={spamMessage.sender}
//         />
//       )}

//       <BlockedMessageAlert open={blockedMessageAlert} message={blockedMessage} onClose={handleBlockedAlertClose} />
//     </Fragment>
//   )
// }

// export default AppLayout()(Chat)


"use client"

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react"
import AppLayout from "../components/layout/AppLayout"

import { Avatar, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Skeleton, Stack, Typography } from "@mui/material"
import { grayColor } from "../constants/color"
import { AttachFile as AttachFileIcon, Send as SendIcon } from "@mui/icons-material"
import { InputBox } from "../components/styles/StyledComponents"
import FileMenu from "../components/dialogs/FileMenu"
import MessageComponent from "../components/shared/MessageComponent"
import InappropriateMessageDialog from "../components/dialogs/InappropriateMessageDialog"
import SpamMessageAlert from "../components/dialogs/SpamMessageAlert"
import BlockedMessageAlert from "../components/dialogs/BlockedMessageAlert"
import { getSocket } from "../socket"
import {
  ALERT,
  CHAT_JOINED,
  CHAT_LEAVED,
  NEW_MESSAGE,
  START_TYPING,
  STOP_TYPING,
  INAPPROPRIATE_MESSAGE,
  MESSAGE_BLOCKED,
  SPAM_DETECTED,
  BLOCK_USER,
  BLOCK_USER_RESULT,
  GET_BLOCKED_USERS,
  REPLY_MESSAGE,
  USER_BLOCKED,
  BLOCK_STATE_CHANGED,
  MESSAGE_FROM_BLOCKED_USER,
  MESSAGE_DELETED,
  MESSAGE_READ,
} from "../constants/events"
import UserActions from "../components/UserActions"
import BlockedUsersList from "../components/BlockedUsersList"
import WebRTCCallModal from "../components/WebRTCCallModal"
import ReplyPreview from "../components/ReplyPreview"
import { useChatDetailsQuery, useDeleteMessageMutation, useGetCallLogsQuery, useGetMessagesQuery } from "../redux/api/api"
import { useErrors, useSocketEvents } from "../hooks/hook"
import { useInfiniteScrollTop } from "6pp"
import { useDispatch } from "react-redux"
import { setIsFileMenu } from "../redux/reducers/misc"
import { removeNewMessagesAlert } from "../redux/reducers/chat"
import { useNavigate } from "react-router-dom"
import background from "./Wallpaper.jpeg"
import "../components/shared/MessageComponent.css"
import { Block as BlockIcon } from "@mui/icons-material"
import IncomingCallDialog from "../components/IncomingCallDialog"
import SportsEsportsIcon from "@mui/icons-material/SportsEsports"
import MemoryIcon from "@mui/icons-material/Memory"
import PhoneIcon from "@mui/icons-material/Phone"
import PhoneMissedIcon from "@mui/icons-material/PhoneMissed"
import VideocamIcon from "@mui/icons-material/Videocam"
import toast from "react-hot-toast"

const getUserId = (value) => {
  if (value == null) return ""
  const id = typeof value === "object" ? (value._id ?? value.id ?? value) : value
  if (id == null) return ""
  if (typeof id === "string") return id
  if (typeof id.toString !== "function") return ""
  const normalizedId = id.toString()
  return normalizedId === "[object Object]" ? "" : normalizedId
}

const formatCallDuration = (durationSeconds = 0) => {
  const minutes = Math.floor(durationSeconds / 60)
  const seconds = durationSeconds % 60
  return minutes ? `${minutes}m ${seconds}s` : `${seconds}s`
}

const Chat = ({ chatId, user }) => {
  const socket = getSocket()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const containerRef = useRef(null)
  const bottomRef = useRef(null)

  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])
  const [page, setPage] = useState(1)
  const [fileMenuAnchor, setFileMenuAnchor] = useState(null)

  // Reply state
  const [replyTo, setReplyTo] = useState(null)

  const [userTyping, setUserTyping] = useState(false)
  const typingTimeout = useRef(null)
  const typingStateRef = useRef(false)
  const incomingTypingTimeout = useRef(null)
  const [initialLoadComplete, setInitialLoadComplete] = useState(false)

  // Blocked users state
  const [blockedUsers, setBlockedUsers] = useState([])
  const [blockedUsersDialogOpen, setBlockedUsersDialogOpen] = useState(false)
  const [blockConfirmationOpen, setBlockConfirmationOpen] = useState(false)
  const [isBlockedByPeer, setIsBlockedByPeer] = useState(false)

  const [activeCall, setActiveCall] = useState(null)
  const [incomingCallData, setIncomingCallData] = useState(null)
  const activeCallRef = useRef(activeCall)
  const incomingCallDataRef = useRef(incomingCallData)
  activeCallRef.current = activeCall
  incomingCallDataRef.current = incomingCallData

  // Inappropriate message dialog state
  const [inappropriateMessage, setInappropriateMessage] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Spam message alert state
  const [spamMessage, setSpamMessage] = useState(null)
  const [spamAlertOpen, setSpamAlertOpen] = useState(false)

  // Blocked message alert state
  const [blockedMessageAlert, setBlockedMessageAlert] = useState(false)
  const [blockedMessage, setBlockedMessage] = useState("")
  const [gameDialogOpen, setGameDialogOpen] = useState(false)
  const [gameInvitation, setGameInvitation] = useState(null)
  const [gameType, setGameType] = useState("tic-tac-toe")

  const chatDetails = useChatDetailsQuery({ chatId, skip: !chatId })

  const oldMessagesChunk = useGetMessagesQuery({ chatId, page })
  const [deleteMessageRequest] = useDeleteMessageMutation()
  const chatReadyForCalls = Boolean(chatDetails.data?.chat && !chatDetails.isError)
  const { data: callLogData, refetch: refetchCallLogs } = useGetCallLogsQuery(
    { chatId },
    { skip: !chatId || !chatReadyForCalls },
  )
  const callLogs = callLogData?.callLogs || []

  const { data: oldMessages, setData: setOldMessages } = useInfiniteScrollTop(
    containerRef,
    oldMessagesChunk.data?.totalPages,
    page,
    setPage,
    oldMessagesChunk.data?.messages,
  )

  const errors = [
    { isError: chatDetails.isError, error: chatDetails.error },
    { isError: oldMessagesChunk.isError, error: oldMessagesChunk.error },
  ]

  const members = chatDetails?.data?.chat?.members

  const startCall = (isVideo) => {
    console.log("[Call] Start requested", { isVideo, chatId, socketConnected: socket.connected, userId: getUserId(user), members })
    if (!members || activeCallRef.current || incomingCallDataRef.current) return
    const currentUserId = getUserId(user)
    if (!currentUserId) {
      alert("Your user information is not ready. Please reload and try again.")
      return
    }

    const recipient = members.find((member) => {
      const memberId = getUserId(member)
      return memberId && memberId !== currentUserId
    })
    const recipientId = getUserId(recipient)
    if (!recipientId) {
      alert("Could not find the other person in this chat.")
      return
    }

    const callId = globalThis.crypto?.randomUUID?.() || `call-${Date.now()}-${Math.random().toString(16).slice(2)}`
    const outgoingCall = {
      callId,
      peerId: recipientId,
      peerName: typeof recipient === "object" ? (recipient.name || "User") : "User",
      isVideo,
      isCaller: true,
      status: "calling",
    }
    activeCallRef.current = outgoingCall
    setActiveCall(outgoingCall)
    console.log("[Call] Emitting call:request", { to: outgoingCall.peerId, callId, chatId, isVideo })
    socket.emit("call:request", {
      to: outgoingCall.peerId,
      callId,
      chatId,
      isVideo,
      fromName: user.name,
    })
  }

  const handleVoiceCall = () => startCall(false)
  const handleVideoCall = () => startCall(true)

  const handleEndCall = (notifyPeer = true) => {
    if (notifyPeer && activeCall) {
      socket.emit("call:end", { to: activeCall.peerId, callId: activeCall.callId })
    }
    activeCallRef.current = null
    setActiveCall(null)
  }

  // Handle accepting incoming call
  const handleAcceptCall = () => {
    if (!incomingCallData) return
    const acceptedCall = {
      callId: incomingCallData.callId,
      peerId: incomingCallData.from,
      peerName: incomingCallData.fromName,
      isVideo: incomingCallData.isVideo,
      isCaller: false,
      status: "connected",
    }
    activeCallRef.current = acceptedCall
    setActiveCall(acceptedCall)
    socket.emit("call:accept", { to: incomingCallData.from, callId: incomingCallData.callId })
    incomingCallDataRef.current = null
    setIncomingCallData(null)
  }

  // Handle rejecting incoming call
  const handleRejectCall = () => {
    if (!incomingCallData) return

    socket.emit("call:reject", { to: incomingCallData.from, callId: incomingCallData.callId })
    incomingCallDataRef.current = null
    setIncomingCallData(null)
  }

  // Handle block user
  const handleBlockUser = () => {
    const currentUserId = getUserId(user)
    const recipient = members?.find((member) => getUserId(member) !== currentUserId)
    if (!recipient) return toast.error("Could not find the other person in this chat.")
    if ((blockedUsers || []).some((blocked) => getUserId(blocked) === getUserId(recipient))) return toast("This user is already blocked.")
    setBlockConfirmationOpen(true)
  }

  const confirmBlockUser = () => {
    const recipient = members?.find((member) => getUserId(member) !== getUserId(user))
    if (!recipient) return
    socket.emit(BLOCK_USER, { userId: getUserId(recipient), chatId })
    setBlockConfirmationOpen(false)
  }

  const chatPartnerId = members?.map(getUserId).find((memberId) => memberId && memberId !== getUserId(user))
  const hasBlockedPartner = (blockedUsers || []).some((blocked) => getUserId(blocked) === chatPartnerId)
  const isChatBlocked = isBlockedByPeer || hasBlockedPartner

  // Open blocked users dialog
  const handleOpenBlockedUsers = () => {
    setBlockedUsersDialogOpen(true)
  }

  // Close blocked users dialog
  const handleCloseBlockedUsers = () => {
    setBlockedUsersDialogOpen(false)
  }

  const messageOnChange = (e) => {
    const nextMessage = e.target.value
    setMessage(nextMessage)

    console.log("[Typing] Message changed", {
      chatId,
      isTyping: typingStateRef.current,
      messageLength: nextMessage.length,
    })

    if (!typingStateRef.current) {
      console.log("[Typing] Emitting START_TYPING", { chatId, members })
      socket.emit(START_TYPING, { members, chatId })
      typingStateRef.current = true
    }

    if (typingTimeout.current) clearTimeout(typingTimeout.current)

    typingTimeout.current = setTimeout(() => {
      console.log("[Typing] Emitting STOP_TYPING", { chatId, members })
      socket.emit(STOP_TYPING, { members, chatId })
      typingStateRef.current = false
    }, 2000)
  }

  useEffect(() => {
    setIsBlockedByPeer(false)
    // A pending stop belongs to the chat where typing began. Clear it when the
    // user switches chats or leaves this screen.
    typingStateRef.current = false
    setUserTyping(false)
    if (typingTimeout.current) clearTimeout(typingTimeout.current)
    if (incomingTypingTimeout.current) clearTimeout(incomingTypingTimeout.current)

    return () => {
      if (typingTimeout.current) clearTimeout(typingTimeout.current)
      if (incomingTypingTimeout.current) clearTimeout(incomingTypingTimeout.current)
    }
  }, [chatId])

  const handleFileOpen = (e) => {
    if (isChatBlocked) return toast.error("You cannot send attachments in this blocked chat.")
    dispatch(setIsFileMenu(true))
    setFileMenuAnchor(e.currentTarget)
  }

  // Handle reply to message
  const handleReplyToMessage = (messageToReply) => {
    setReplyTo(messageToReply)
  }

  // Cancel reply
  const handleCancelReply = () => {
    setReplyTo(null)
  }

  const handleDeleteMessage = async (messageToDelete) => {
    try {
      await deleteMessageRequest({
        messageId: messageToDelete._id,
        chatId,
        senderId: getUserId(messageToDelete.sender),
        content: messageToDelete.content || "",
        createdAt: messageToDelete.createdAt,
      }).unwrap()
    } catch (error) {
      toast.error(error?.data?.message || "Could not delete this message.")
    }
  }

  const submitHandler = (e) => {
    e.preventDefault()

    if (isChatBlocked) return toast.error("Messages cannot be sent in this blocked chat.")

    if (!message.trim()) return

    // Check if this is a reply
    if (replyTo) {
      // Emit reply message event
      socket.emit(REPLY_MESSAGE, {
        chatId,
        members,
        message,
        replyToId: replyTo._id,
        replyToSender: replyTo.sender,
        replyToContent: replyTo.content,
      })

      // Clear reply state
      setReplyTo(null)
    } else {
      // Regular message
      socket.emit(NEW_MESSAGE, { chatId, members, message })
    }

    setMessage("")
  }

  const handleInappropriateIgnore = () => {
    setDialogOpen(false)
    setInappropriateMessage(null)
  }

  const handleInappropriateBlock = () => {
    const senderId = inappropriateMessage?.sender?._id
    setDialogOpen(false)
    setInappropriateMessage(null)
    if (senderId) socket.emit(BLOCK_USER, { userId: senderId, chatId })
  }

  const handleSpamAlertIgnore = (event) => {
    event?.preventDefault()
    event?.stopPropagation()
    setSpamAlertOpen(false)
    setSpamMessage(null)
  }

  const handleSpamAlertBlock = (event) => {
    event?.preventDefault()
    event?.stopPropagation()
    const senderId = spamMessage?.sender?._id
    setSpamAlertOpen(false)
    setSpamMessage(null)
    if (senderId) socket.emit(BLOCK_USER, { userId: getUserId(senderId), chatId })
  }

  const handleBlockedAlertClose = () => {
    setBlockedMessageAlert(false)
  }

  // Socket.IO carries call invitations and WebRTC signaling between peers.
  useEffect(() => {
    const onBlockedUsersResponse = (data) => {
      setBlockedUsers(data?.blockedUsers || [])
      if (String(data?.chatId) === String(chatId)) {
        setIsBlockedByPeer(Boolean(data?.blockedByPeer))
      }
    }
    socket.on("blocked-users-response", onBlockedUsersResponse)
    const requestBlockedUsers = () => socket.emit(GET_BLOCKED_USERS, { chatId })
    requestBlockedUsers()
    socket.on("connect", requestBlockedUsers)

    const incomingCallListener = (data) => {
      console.log("[Call] Received call:request", data)
      if (activeCallRef.current || incomingCallDataRef.current) {
        socket.emit("call:reject", { to: data.from, callId: data.callId, reason: "busy" })
        return
      }
      incomingCallDataRef.current = data
      setIncomingCallData(data)
    }
    const callAcceptedListener = (data) => {
      console.log("[Call] Received call:accept", data)
      if (activeCallRef.current?.callId !== data.callId) return
      activeCallRef.current = { ...activeCallRef.current, status: "connected" }
      setActiveCall((call) => call?.callId === data.callId ? { ...call, status: "connected" } : call)
    }
    const callRejectedListener = (data) => {
      console.log("[Call] Received call:reject", data)
      if (activeCallRef.current?.callId !== data.callId) return
      activeCallRef.current = null
      setActiveCall(null)
      alert(data.reason === "busy"
        ? "The other person is busy."
        : data.reason === "offline"
          ? "The other person is offline. The call was recorded as missed."
          : "The call was declined.")
    }
    const callEndedListener = (data) => {
      console.log("[Call] Received call:end", data)
      if (activeCallRef.current?.callId === data.callId) {
        activeCallRef.current = null
        setActiveCall(null)
      }
      if (incomingCallDataRef.current?.callId === data.callId) {
        incomingCallDataRef.current = null
        setIncomingCallData(null)
      }
    }

    socket.on("connect", () => console.log("[Call] Socket connected", { socketId: socket.id }))
    socket.on("disconnect", (reason) => console.log("[Call] Socket disconnected", { reason }))
    socket.on("connect_error", (error) => console.log("[Call] Socket connection error", error))
    console.log("[Call] Registering signaling listeners", { chatId, socketConnected: socket.connected, socketId: socket.id })
    socket.on("call:request", incomingCallListener)
    socket.on("call:accept", callAcceptedListener)
    socket.on("call:reject", callRejectedListener)
    socket.on("call:end", callEndedListener)

    // Add inappropriate message detection listener
    const onInappropriateMessage = (data) => {
      if (String(data?.chatId) !== String(chatId)) return
      if (getUserId(data?.message?.sender) === getUserId(user)) return

      setInappropriateMessage({
        content: data.message.content,
        sender: data.message.sender,
      })
      setDialogOpen(true)
    }
    socket.on(INAPPROPRIATE_MESSAGE, onInappropriateMessage)

    const onMessageBlocked = (data) => {
      setBlockedMessage(data.message)
      setBlockedMessageAlert(true)
    }
    const onMessageFromBlockedUser = (data) => console.log("Blocked user tried to send message:", data)
    socket.on(MESSAGE_BLOCKED, onMessageBlocked)
    socket.on(MESSAGE_FROM_BLOCKED_USER, onMessageFromBlockedUser)

    // Add spam detection listener
    const onSpamDetected = (data) => {
      if (String(data?.chatId) !== String(chatId)) return
      if (getUserId(data?.message?.sender) === getUserId(user)) return

      setSpamMessage({
        content: data.message.content,
        sender: data.message.sender,
      })
      setSpamAlertOpen(true)
    }
    socket.on(SPAM_DETECTED, onSpamDetected)

    const onBlockResult = (data) => {
      if (!data?.success) return toast.error(data?.message || "Could not block this user.")
      setBlockedUsers((previous) => (previous || []).some((entry) => getUserId(entry) === getUserId(data.blockedUser))
        ? previous
        : [...(previous || []), data.blockedUser || { _id: chatPartnerId }])
      toast.success(`${data.blockedUser?.name || "User"} has been blocked.`)
    }
    const onUserBlocked = (data) => {
      if (data?.chatId && String(data.chatId) !== String(chatId)) return
      if (data?.blockedBy && getUserId(data.blockedBy) === chatPartnerId) {
        setIsBlockedByPeer(true)
        toast("Your chat partner has blocked you. Messaging is unavailable.")
      }
      if (data?.blockedBy && getUserId(data.blockedBy) === getUserId(user)) {
        setBlockedUsers((previous) => previous?.some((entry) => getUserId(entry) === chatPartnerId)
          ? previous
          : [...(previous || []), members?.find((member) => getUserId(member) === chatPartnerId) || { _id: chatPartnerId }])
      }
    }
    const onUserUnblockedByPeer = (data) => {
      if (String(data?.userId) !== String(chatPartnerId)) return
      setIsBlockedByPeer(false)
      toast("Your chat partner has unblocked you.")
    }
    const onOwnUserUnblocked = (data) => {
      if (String(data?.userId) !== String(chatPartnerId) || !data.success) return
      setBlockedUsers((previous) => (previous || []).filter((entry) => getUserId(entry) !== chatPartnerId))
    }
    const onBlockStateChanged = (data) => {
      const blockerId = getUserId(data?.blockedBy)
      const blockedUserId = String(data?.blockedUserId || "")
      if (data?.chatId && String(data.chatId) !== String(chatId)) return

      if (data?.action === "blocked") {
        if (blockerId === getUserId(user) && blockedUserId === chatPartnerId) {
          setBlockedUsers((previous) => (previous || []).some((entry) => getUserId(entry) === chatPartnerId)
            ? previous
            : [...(previous || []), members?.find((member) => getUserId(member) === chatPartnerId) || { _id: chatPartnerId }])
        }
        if (blockerId === chatPartnerId && blockedUserId === getUserId(user)) setIsBlockedByPeer(true)
      }

      if (data?.action === "unblocked") {
        if (blockerId === getUserId(user) && blockedUserId === chatPartnerId) {
          setBlockedUsers((previous) => (previous || []).filter((entry) => getUserId(entry) !== chatPartnerId))
        }
        if (blockerId === chatPartnerId && blockedUserId === getUserId(user)) setIsBlockedByPeer(false)
      }
    }
    socket.on(BLOCK_USER_RESULT, onBlockResult)
    socket.on(USER_BLOCKED, onUserBlocked)
    socket.on("user-unblocked-by-peer", onUserUnblockedByPeer)
    socket.on("user-unblocked", onOwnUserUnblocked)
    socket.on(BLOCK_STATE_CHANGED, onBlockStateChanged)

    return () => {
      socket.off("call:request", incomingCallListener)
      socket.off("call:accept", callAcceptedListener)
      socket.off("call:reject", callRejectedListener)
      socket.off("call:end", callEndedListener)
      socket.off("blocked-users-response", onBlockedUsersResponse)
      socket.off("connect", requestBlockedUsers)
      socket.off(INAPPROPRIATE_MESSAGE, onInappropriateMessage)
      socket.off(SPAM_DETECTED, onSpamDetected)
      socket.off(MESSAGE_BLOCKED, onMessageBlocked)
      socket.off(MESSAGE_FROM_BLOCKED_USER, onMessageFromBlockedUser)
      socket.off(USER_BLOCKED, onUserBlocked)
      socket.off(BLOCK_USER_RESULT, onBlockResult)
      socket.off("user-unblocked-by-peer", onUserUnblockedByPeer)
      socket.off("user-unblocked", onOwnUserUnblocked)
      socket.off(BLOCK_STATE_CHANGED, onBlockStateChanged)
    }
  }, [chatId, socket, chatPartnerId, user, members])

  useEffect(() => {
    const matchesChat = (data) => String(data?.chatId) === String(chatId)
    const onInvitation = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(data)
      setGameType(data.gameType || "tic-tac-toe")
      setGameDialogOpen(true)
    }
    const onState = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      navigate(`/chat/${chatId}/tic-tac-toe`)
    }
    const onAccepted = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      const acceptedGameType = data.gameType || "tic-tac-toe"
      navigate(`/chat/${chatId}/${acceptedGameType === "memory" ? "memory-game" : "tic-tac-toe"}`)
    }
    const onInviteSent = (data) => {
      if (!matchesChat(data)) return
      setGameType(data.gameType || "tic-tac-toe")
      setGameInvitation({ pending: true })
      setGameDialogOpen(true)
    }
    const onMemoryAccepted = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      navigate(`/chat/${chatId}/memory-game`)
    }
    const onDeclined = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      setGameDialogOpen(false)
      window.alert(`${data.by || "Your chat partner"} declined the game invitation.`)
    }
    const onCancelled = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      setGameDialogOpen(false)
    }
    const onEnded = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      setGameDialogOpen(false)
    }
    const onError = (data) => {
      if (!matchesChat(data)) return
      setGameInvitation(null)
      setGameDialogOpen(false)
      window.alert(data.message)
    }
    const onCallLog = (data) => {
      if (String(data?.chatId) === String(chatId)) refetchCallLogs()
    }
    socket.on("game:invitation", onInvitation)
    socket.on("game:state", onState)
    socket.on("game:invitation-accepted", onAccepted)
    socket.on("memory:invitation-accepted", onMemoryAccepted)
    socket.on("game:invitation-sent", onInviteSent)
    socket.on("game:declined", onDeclined)
    socket.on("game:cancelled", onCancelled)
    socket.on("game:ended", onEnded)
    socket.on("game:error", onError)
    socket.on("call:log", onCallLog)
    return () => {
      socket.off("game:invitation", onInvitation)
      socket.off("game:state", onState)
      socket.off("game:invitation-accepted", onAccepted)
      socket.off("memory:invitation-accepted", onMemoryAccepted)
      socket.off("game:invitation-sent", onInviteSent)
      socket.off("game:declined", onDeclined)
      socket.off("game:cancelled", onCancelled)
      socket.off("game:ended", onEnded)
      socket.off("game:error", onError)
      socket.off("call:log", onCallLog)
    }
  }, [chatId, socket, navigate, refetchCallLogs])

  useEffect(() => {
    socket.emit(CHAT_JOINED, { userId: user._id, members })
    dispatch(removeNewMessagesAlert(chatId))
    if (document.visibilityState === "visible") socket.emit(MESSAGE_READ, { chatId })

    // Add this: Scroll to the bottom when opening a new chat to show recent messages
    setTimeout(() => {
      if (bottomRef.current) {
        bottomRef.current.scrollIntoView({ behavior: "auto" })
      }
    }, 100)

    return () => {
      setMessages([])
      setMessage("")
      setOldMessages([])
      setPage(1)
      setReplyTo(null)
      socket.emit(CHAT_LEAVED, { userId: user._id, members })
    }
  }, [chatId])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") socket.emit(MESSAGE_READ, { chatId })
    }
    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [chatId, socket])

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, callLogs])

  useEffect(() => {
    if (chatDetails.isError) return navigate("/")
  }, [chatDetails.isError])

  const newMessagesListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) return

      // Check if message already exists to prevent duplicates
      setMessages((prev) => {
        const messageExists = prev.some((msg) => msg._id === data.message._id)
        if (messageExists) return prev
        return [...prev, data.message]
      })

      // Auto-scroll to bottom when new message arrives
      setTimeout(() => {
        if (bottomRef.current) {
          bottomRef.current.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
      if (document.visibilityState === "visible") socket.emit(MESSAGE_READ, { chatId })
    },
    [chatId, socket],
  )

  // Reply message listener
  const replyMessageListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) return

      // Check if message already exists to prevent duplicates
      setMessages((prev) => {
        const messageExists = prev.some((msg) => msg._id === data.message._id)
        if (messageExists) return prev
        return [...prev, data.message]
      })

      // Auto-scroll to bottom when new reply arrives
      setTimeout(() => {
        if (bottomRef.current) {
          bottomRef.current.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
      if (document.visibilityState === "visible") socket.emit(MESSAGE_READ, { chatId })
    },
    [chatId, socket],
  )

  useEffect(() => {
    if (oldMessagesChunk.data?.messages && !initialLoadComplete) {
      setInitialLoadComplete(true)

      // After initial messages are loaded, scroll to bottom to show most recent
      setTimeout(() => {
        if (bottomRef.current) {
          bottomRef.current.scrollIntoView({ behavior: "auto" })
        }
      }, 100)
    }
  }, [oldMessagesChunk.data?.messages])

  const startTypingListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) {
        console.log("[Typing] Ignored START_TYPING for another chat", {
          eventChatId: data.chatId,
          chatId,
        })
        return
      }

      if (data.senderId?.toString() === user?._id?.toString()) return

      console.log("[Typing] Received START_TYPING", data)
      setUserTyping(true)
      if (incomingTypingTimeout.current) clearTimeout(incomingTypingTimeout.current)
      incomingTypingTimeout.current = setTimeout(() => {
        setUserTyping(false)
        incomingTypingTimeout.current = null
      }, 4000)
    },
    [chatId, socket, user?._id],
  )

  const stopTypingListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) {
        console.log("[Typing] Ignored STOP_TYPING for another chat", {
          eventChatId: data.chatId,
          chatId,
        })
        return
      }

      if (data.senderId?.toString() === user?._id?.toString()) return

      console.log("[Typing] Received STOP_TYPING", data)
      setUserTyping(false)
      if (incomingTypingTimeout.current) {
        clearTimeout(incomingTypingTimeout.current)
        incomingTypingTimeout.current = null
      }
    },
    [chatId, socket, user?._id],
  )

  const messageDeletedListener = useCallback((data) => {
    if (String(data?.chatId) !== String(chatId)) return
    const deletedMessageId = String(data.messageId)
    setOldMessages((previous) => previous.filter((item) => String(item._id) !== deletedMessageId))
    setMessages((previous) => previous.filter((item) => String(item._id) !== deletedMessageId))
    if (String(data.deletedBy) === getUserId(user)) toast.success("Message deleted")
  }, [chatId, setOldMessages, user])

  const messageReadListener = useCallback((data) => {
    if (String(data?.chatId) !== String(chatId) || !Array.isArray(data.messageIds)) return
    const readMessageIds = new Set(data.messageIds.map(String))
    const markRead = (previous) => previous.map((item) => (
      readMessageIds.has(String(item._id))
        ? { ...item, readBy: [...new Set([...(item.readBy || []).map((reader) => String(reader?._id || reader)), String(data.readerId)])] }
        : item
    ))
    setOldMessages(markRead)
    setMessages(markRead)
  }, [chatId, setOldMessages])

  const alertListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) return
      const messageForAlert = {
        content: data.message,
        sender: {
          _id: "djasdhajksdhasdsadasdas",
          name: "Admin",
        },
        chat: chatId,
        createdAt: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, messageForAlert])
    },
    [chatId],
  )

  const eventHandler = useMemo(() => ({
    [ALERT]: alertListener,
    [NEW_MESSAGE]: newMessagesListener,
    [REPLY_MESSAGE]: replyMessageListener,
    [START_TYPING]: startTypingListener,
    [STOP_TYPING]: stopTypingListener,
    [MESSAGE_DELETED]: messageDeletedListener,
    [MESSAGE_READ]: messageReadListener,
  }), [alertListener, messageDeletedListener, messageReadListener, newMessagesListener, replyMessageListener, startTypingListener, stopTypingListener])

  useSocketEvents(socket, eventHandler)

  useErrors(errors)

  const allMessages = [...oldMessages, ...messages]

  // Process messages to include reply references
  const processedMessages = allMessages.map((message) => {
    if (message.replyTo) {
      // Find the message being replied to
      const replyToMessage = allMessages.find((m) => m._id === message.replyTo)
      if (replyToMessage) {
        return {
          ...message,
          replyToMessage,
        }
      }
    }
    return message
  })

  const timelineItems = [
    ...processedMessages.map((message) => ({ kind: "message", item: message, createdAt: message.createdAt })),
    ...callLogs.map((callLog) => ({ kind: "call", item: callLog, createdAt: callLog.startedAt || callLog.createdAt })),
  ].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

  return chatDetails.isLoading ? (
    <Skeleton />
  ) : (
    <Fragment>
      <Stack
        ref={containerRef}
        boxSizing={"border-box"}
        padding={"1rem"}
        spacing={"1rem"}
        bgcolor={grayColor}
        height={"92.3vh"}
        sx={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          overflowX: "hidden",
          overflowY: "auto",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            zIndex: 10,
            backgroundColor: "rgba(16,24,39,0.84)",
            borderRadius: "10px",
            padding: "8px 16px",
          }}
        >
          <div>{/* You can add chat title or other info here */}</div>
          <div style={{ display: "flex", gap: "8px" }}>
            <IconButton onClick={() => { setGameType("tic-tac-toe"); setGameInvitation(null); setGameDialogOpen(true) }} sx={{ color: "white" }} title="Play Tic Tac Toe" aria-label="Play Tic Tac Toe">
              <SportsEsportsIcon />
            </IconButton>
            <IconButton onClick={() => { setGameType("memory"); setGameInvitation(null); setGameDialogOpen(true) }} sx={{ color: "white" }} title="Play Memory Game" aria-label="Play Memory Game">
              <MemoryIcon />
            </IconButton>
            <IconButton onClick={handleOpenBlockedUsers} sx={{ color: "#87ceeb", borderRadius: 2.5, transition: "all .18s ease", "&:hover": { color: "#f7f7f7", bgcolor: "rgba(38,148,171,.16)" } }} title="Blocked Users" aria-label="View blocked users">
              <BlockIcon />
            </IconButton>
            <UserActions
              chatId={chatId}
              members={members}
              user={user}
              groupChat={chatDetails?.data?.chat?.groupChat}
              onVoiceCall={handleVoiceCall}
              onVideoCall={handleVideoCall}
              onBlockUser={handleBlockUser}
            />
          </div>
        </div>

        <Stack
          height="88%"
          sx={{
            overflowX: "hidden",
            overflowY: "auto",
          }}
        >
          {timelineItems.map(({ kind, item }) => kind === "message" ? (
            <div key={item._id} className="message-container">
              <MessageComponent message={item} user={user} onReply={handleReplyToMessage} onDelete={handleDeleteMessage} />
            </div>
          ) : (
            <div key={`call-${item._id}`} style={{ display: "flex", justifyContent: "center", width: "100%", padding: "4px 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", borderRadius: 16, color: "white", background: "rgba(12,20,38,.68)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(12px)", boxShadow: "0 8px 24px rgba(0,0,0,.22)" }}>
                {item.status === "missed" ? <PhoneMissedIcon sx={{ color: "#fca5a5" }} /> : item.type === "video" ? <VideocamIcon sx={{ color: "#93c5fd" }} /> : <PhoneIcon sx={{ color: "#86efac" }} />}
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>
                    {item.status === "missed" ? "Missed" : item.status === "declined" ? "Declined" : item.status === "failed" ? "Failed" : getUserId(item.caller) === getUserId(user) ? "Outgoing" : "Incoming"} {item.status === "missed" || item.status === "declined" || item.status === "failed" ? (getUserId(item.caller) === getUserId(user) ? "outgoing" : "incoming") : ""} {item.type} call
                    {item.status === "completed" ? ` · ${formatCallDuration(item.durationSeconds)}` : ""}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,.68)" }}>{new Date(item.startedAt || item.createdAt || item.endedAt).toLocaleString()}</div>
                </div>
              </div>
            </div>
          ))}

          <div ref={bottomRef} />
        </Stack>

        <form
          style={{
            height: "12%",
          }}
          onSubmit={submitHandler}
        >
          <Stack
            direction={"column"}
            sx={{
              backdropFilter: "blur(10px)",
              background: "rgba(255,255,255,.3)",
              borderRadius: replyTo ? "10px" : "50px",
              padding: "0.5rem",
            }}
          >
            {userTyping && (
              <Box
                role="status"
                aria-live="polite"
                aria-label="The other person is typing"
                sx={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.9,
                  mx: 1,
                  my: 0.5,
                  px: 1.35,
                  py: 0.65,
                  borderRadius: "999px",
                  color: "#2C4950",
                  background: "rgba(255,255,255,.94)",
                  border: "1px solid rgba(38,148,171,.28)",
                  boxShadow: "0 4px 14px rgba(12,20,38,.1)",
                }}
              >
                <Box sx={{ display: "inline-flex", gap: "3px", alignItems: "center" }} aria-hidden="true">
                  {[0, 1, 2].map((dot) => (
                    <Box key={dot} component="span" sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: "#2694ab", animation: "typingPulse 1.2s ease-in-out infinite", animationDelay: `${dot * 0.16}s`, "@keyframes typingPulse": { "0%, 60%, 100%": { opacity: 0.38, transform: "translateY(0)" }, "30%": { opacity: 1, transform: "translateY(-3px)" } } }} />
                  ))}
                </Box>
                <Typography variant="caption" sx={{ color: "#2C4950", fontWeight: 700, letterSpacing: ".01em" }}>is typing</Typography>
              </Box>
            )}
            {/* Reply preview */}
            {replyTo && <ReplyPreview replyMessage={replyTo} onCancelReply={handleCancelReply} />}
            {isChatBlocked && (
              <Typography role="status" sx={{ px: 2, pt: 1, color: "rgba(255,255,255,.78)", fontSize: 13 }}>
                Messaging is unavailable because this chat is blocked.
              </Typography>
            )}

            <Stack direction={"row"} height={"100%"} padding={"0.5rem"} alignItems={"center"} position={"relative"}>
              <IconButton
                disabled={isChatBlocked}
                sx={{
                  position: "absolute",
                  left: "1rem",
                  rotate: "30deg",
                }}
                onClick={handleFileOpen}
              >
                <AttachFileIcon />
              </IconButton>

              <InputBox
                placeholder={replyTo ? `Reply to ${replyTo.sender.name}...` : "Type Message Here..."}
                value={message}
                onChange={messageOnChange}
                disabled={isChatBlocked}
                sx={{
                  backgroundColor: "rgba(255, 255,255, 0.72)",
                  height: "2.5rem",
                }}
              />

              <IconButton
                type="submit"
                disabled={isChatBlocked}
                sx={{
                  color: "white",
                  marginLeft: "1rem",
                  padding: "0.5rem",
                }}
              >
                <SendIcon />
              </IconButton>
            </Stack>
          </Stack>
        </form>

        {activeCall && (
          <WebRTCCallModal
            socket={socket}
            callId={activeCall.callId}
            peerId={activeCall.peerId}
            peerName={activeCall.peerName}
            userId={getUserId(user)}
            isVideo={activeCall.isVideo}
            isCaller={activeCall.isCaller}
            accepted={activeCall.status === "connected"}
            onClose={handleEndCall}
          />
        )}

        {/* Incoming Call Dialog */}
        {incomingCallData && (
          <IncomingCallDialog
            open={Boolean(incomingCallData)}
            caller={{
              _id: incomingCallData.from,
              name: incomingCallData.fromName,
            }}
            isVideo={incomingCallData.isVideo}
            onAccept={handleAcceptCall}
            onReject={handleRejectCall}
          />
        )}

        {/* Blocked Users List Dialog */}
        <BlockedUsersList
          open={blockedUsersDialogOpen}
          onClose={handleCloseBlockedUsers}
          onUnblocked={(unblockedId) => setBlockedUsers((previous) => (previous || []).filter((blocked) => getUserId(blocked) !== String(unblockedId)))}
        />
        <Dialog
          open={blockConfirmationOpen}
          onClose={() => setBlockConfirmationOpen(false)}
          maxWidth="xs"
          fullWidth
          PaperProps={{ sx: { color: "white", background: "rgba(12,20,38,.88)", backdropFilter: "blur(22px)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 4, boxShadow: "0 24px 70px rgba(0,0,0,.5)" } }}
        >
          <DialogTitle sx={{ fontWeight: 800, background: "linear-gradient(120deg,rgba(16,185,129,.24),rgba(59,130,246,.22))" }}>Block this person?</DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <Typography sx={{ color: "rgba(255,255,255,.78)" }}>
              {`You and ${members?.find((member) => getUserId(member) !== getUserId(user))?.name || "this person"} will no longer be able to send messages to each other in this chat.`}
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setBlockConfirmationOpen(false)} sx={{ color: "rgba(255,255,255,.78)" }}>Cancel</Button>
            <Button onClick={confirmBlockUser} variant="contained" sx={{ borderRadius: 3, background: "linear-gradient(120deg,#10b981,#3b82f6)" }}>Block</Button>
          </DialogActions>
        </Dialog>
      </Stack>
      <FileMenu anchorE1={fileMenuAnchor} chatId={chatId} />

      <Dialog
        open={gameDialogOpen}
        onClose={() => setGameDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { color: "white", background: "rgba(12,20,38,.82)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 4, boxShadow: "0 24px 70px rgba(0,0,0,.45)" } }}
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: 800 }}>{gameType === "memory" ? "Memory Game" : "Tic Tac Toe"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} alignItems="center" sx={{ py: 1 }}>
            <Avatar sx={{ width: 64, height: 64, color: "white", background: "linear-gradient(135deg,#22c55e,#3b82f6)", boxShadow: "0 8px 24px rgba(59,130,246,.35)" }}>
              {gameType === "memory" ? <MemoryIcon /> : <SportsEsportsIcon />}
            </Avatar>
            <Typography textAlign="center" sx={{ color: "rgba(255,255,255,.82)" }}>
              {gameInvitation?.pending
                ? "Invitation sent. Waiting for your chat partner to accept"
                : gameInvitation
                  ? `${gameInvitation.inviterName} invited you to play.`
                  : "Invite your chat partner to play a live game?"}
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 1, pb: 2.5, px: 3 }}>
          {gameInvitation && !gameInvitation.pending ? (
            <>
              <Button onClick={() => { socket.emit(gameType === "memory" ? "memory:respond" : "game:respond", { chatId, accepted: false }); setGameDialogOpen(false); setGameInvitation(null) }} variant="outlined" sx={{ color: "white", borderColor: "rgba(255,255,255,.35)" }}>Decline</Button>
              <Button onClick={() => socket.emit(gameType === "memory" ? "memory:respond" : "game:respond", { chatId, accepted: true })} variant="contained" sx={{ background: "linear-gradient(90deg,#22c55e,#3b82f6)", fontWeight: 700 }}>Accept</Button>
            </>
          ) : gameInvitation?.pending ? (
            <Button onClick={() => setGameDialogOpen(false)} variant="outlined" sx={{ color: "white", borderColor: "rgba(255,255,255,.35)" }}>Close</Button>
          ) : (
            <>
              <Button onClick={() => setGameDialogOpen(false)} variant="outlined" sx={{ color: "white", borderColor: "rgba(255,255,255,.35)" }}>Cancel</Button>
              <Button onClick={() => socket.emit(gameType === "memory" ? "memory:invite" : "game:invite", { chatId })} variant="contained" sx={{ background: "linear-gradient(90deg,#22c55e,#3b82f6)", fontWeight: 700 }}>Send invite</Button>
            </>
          )}
        </DialogActions>
      </Dialog>

      {/* Inappropriate Message Dialog */}
      {inappropriateMessage && (
        <InappropriateMessageDialog
          open={dialogOpen}
          onIgnore={handleInappropriateIgnore}
          onBlock={handleInappropriateBlock}
          message={inappropriateMessage.content}
          sender={inappropriateMessage.sender}
        />
      )}

      {/* Spam Message Alert */}
      {spamMessage && (
        <SpamMessageAlert
          open={spamAlertOpen}
          onIgnore={handleSpamAlertIgnore}
          onBlock={handleSpamAlertBlock}
          message={spamMessage.content}
          sender={spamMessage.sender}
        />
      )}

      <BlockedMessageAlert open={blockedMessageAlert} message={blockedMessage} onClose={handleBlockedAlertClose} />
    </Fragment>
  )
}

export default AppLayout()(Chat)
