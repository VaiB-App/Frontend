// "use client"

// import { useState } from "react"
// import { IconButton, Menu, MenuItem } from "@mui/material"
// import {
//   MoreVert as MoreVertIcon,
//   Block as BlockIcon,
//   Call as CallIcon,
//   Videocam as VideocamIcon,
// } from "@mui/icons-material"
// import { getSocket } from "../socket"
// import { BLOCK_USER } from "../constants/events"

// const UserActions = ({ chatId, members, user, onVoiceCall, onVideoCall }) => {
//   const [anchorEl, setAnchorEl] = useState(null)
//   const socket = getSocket()

//   // Find the other user in the chat (not the current user)
//   const otherUser = members?.find((member) => member._id !== user._id)

//   const handleMenuOpen = (event) => {
//     setAnchorEl(event.currentTarget)
//   }

//   const handleMenuClose = () => {
//     setAnchorEl(null)
//   }

//   const handleBlockUser = () => {
//     if (otherUser) {
//       socket.emit(BLOCK_USER, { userId: otherUser._id })
//       // You might want to show a confirmation toast or message here
//     }
//     handleMenuClose()
//   }

//   const handleVoiceCall = () => {
//     onVoiceCall()
//     handleMenuClose()
//   }

//   const handleVideoCall = () => {
//     onVideoCall()
//     handleMenuClose()
//   }

//   return (
//     <div className="user-actions">
//       <IconButton onClick={handleMenuOpen} sx={{ color: "white" }}>
//         <MoreVertIcon />
//       </IconButton>

//       <Menu
//         anchorEl={anchorEl}
//         open={Boolean(anchorEl)}
//         onClose={handleMenuClose}
//         anchorOrigin={{
//           vertical: "bottom",
//           horizontal: "right",
//         }}
//         transformOrigin={{
//           vertical: "top",
//           horizontal: "right",
//         }}
//       >
//         <MenuItem onClick={handleVoiceCall}>
//           <CallIcon fontSize="small" sx={{ mr: 1 }} />
//           Voice Call
//         </MenuItem>
//         <MenuItem onClick={handleVideoCall}>
//           <VideocamIcon fontSize="small" sx={{ mr: 1 }} />
//           Video Call
//         </MenuItem>
//         {otherUser && (
//           <MenuItem onClick={handleBlockUser} sx={{ color: "error.main" }}>
//             <BlockIcon fontSize="small" sx={{ mr: 1 }} />
//             Block User
//           </MenuItem>
//         )}
//       </Menu>
//     </div>
//   )
// }

// export default UserActions


"use client"

import { useState } from "react"
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Menu, MenuItem, ListItemIcon, ListItemText, Typography } from "@mui/material"
import { MoreVertical, Phone, Video, UserX, Flag, Trash2 } from "lucide-react"
import ReportUserForm from "./ReportUserForm"
import { champagne, champagneLight, ivory, ivoryMuted, oliveDark, oliveDeep, oliveSurface } from "../constants/color"
import { useDeleteChatMutation } from "../redux/api/api"

const UserActions = ({ chatId, members, user, groupChat, onVoiceCall, onVideoCall, onBlockUser }) => {
  const [anchorEl, setAnchorEl] = useState(null)
  const [reportOpen, setReportOpen] = useState(false)
  const [deleteHistoryOpen, setDeleteHistoryOpen] = useState(false)
  const [deleteChat, { isLoading: isDeleting, error: deleteError }] = useDeleteChatMutation()
  const open = Boolean(anchorEl)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleVoiceCall = () => {
    handleClose()
    onVoiceCall()
  }

  const handleVideoCall = () => {
    handleClose()
    onVideoCall()
  }

  const handleBlockUser = () => {
    handleClose()
    onBlockUser?.()
  }

  const handleReportUser = () => {
    handleClose()
    setReportOpen(true)
  }

  const handleDeleteHistory = () => {
    handleClose()
    setDeleteHistoryOpen(true)
  }

  const confirmDeleteHistory = async () => {
    try {
      await deleteChat(chatId).unwrap()
      setDeleteHistoryOpen(false)
    } catch (error) {
      // Keep the confirmation open so the user can retry after a request failure.
    }
  }

  const currentUserId = String(user?._id ?? user?.id ?? user ?? "")
  const otherUser = members?.find((member) => String(member?._id ?? member) !== currentUserId)
  const reportedUserId = String(otherUser?._id ?? otherUser ?? "")

  const actionItemSx = {
    minHeight: 46,
    mx: 0.65,
    my: 0.25,
    px: 1.2,
    borderRadius: 2,
    color: ivory,
    "&:hover": { backgroundColor: "rgba(38,148,171,.14)" },
    "& .MuiListItemIcon-root": { minWidth: 36, color: champagneLight },
  }

  return (
    <>
      <IconButton
        id="user-actions-button"
        onClick={handleClick}
        aria-controls={open ? "user-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        title="Chat options"
        sx={{ color: ivory, borderRadius: 2.5, transition: "all .18s ease", "&:hover": { color: champagneLight, bgcolor: "rgba(38,148,171,.16)" } }}
      >
        <MoreVertical size={20} strokeWidth={1.8} />
      </IconButton>

      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "user-actions-button",
          sx: { py: 0.6 },
        }}
        PaperProps={{ sx: { minWidth: 230, py: 0.7, color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, border: "1px solid rgba(38,148,171,.28)", borderRadius: 3, boxShadow: "0 18px 44px rgba(12,20,38,.4)", backdropFilter: "blur(18px)" } }}
      >
        <Box sx={{ px: 2, pt: 0.8, pb: 1.1, mx: 0.65, mb: 0.5, borderBottom: "1px solid rgba(38,148,171,.2)" }}>
          <Typography variant="overline" sx={{ color: champagneLight, fontWeight: 800, letterSpacing: ".13em", lineHeight: 1.5 }}>CHAT OPTIONS</Typography>
          <Typography variant="caption" display="block" sx={{ color: ivoryMuted }}>Call, manage, or report this chat</Typography>
        </Box>
        <MenuItem onClick={handleVoiceCall} sx={actionItemSx}>
          <ListItemIcon>
            <Phone size={18} strokeWidth={1.8} />
          </ListItemIcon>
          <ListItemText>Voice Call</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleVideoCall} sx={actionItemSx}>
          <ListItemIcon>
            <Video size={18} strokeWidth={1.8} />
          </ListItemIcon>
          <ListItemText>Video Call</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleBlockUser} sx={{ ...actionItemSx, minHeight: 48, background: "linear-gradient(110deg,rgba(95,158,160,.22),rgba(38,148,171,.2))", border: "1px solid rgba(135,206,235,.28)", "& .MuiListItemIcon-root": { minWidth: 36, color: "white" }, "& .MuiListItemText-primary": { color: "white", fontWeight: 700 }, "&:hover": { background: "linear-gradient(110deg,rgba(95,158,160,.34),rgba(38,148,171,.34))", borderColor: "rgba(135,206,235,.5)" } }}>
          <ListItemIcon>
            <UserX size={18} strokeWidth={1.8} />
          </ListItemIcon>
          <ListItemText>Block User</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleReportUser} sx={actionItemSx}>
          <ListItemIcon>
            <Flag size={18} strokeWidth={1.8} />
          </ListItemIcon>
          <ListItemText>Report User</ListItemText>
        </MenuItem>

        {!groupChat && (
          <MenuItem onClick={handleDeleteHistory} sx={{ ...actionItemSx, color: "#ffc6c6", "& .MuiListItemIcon-root": { minWidth: 36, color: "#ff9b9b" } }}>
            <ListItemIcon><Trash2 size={18} strokeWidth={1.8} /></ListItemIcon>
            <ListItemText>Delete Chat History</ListItemText>
          </MenuItem>
        )}

      </Menu>
      <Dialog open={deleteHistoryOpen} onClose={() => !isDeleting && setDeleteHistoryOpen(false)} PaperProps={{ sx: { color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, backdropFilter: "blur(22px)", border: "1px solid rgba(38,148,171,.28)", borderRadius: 4, boxShadow: "0 24px 70px rgba(0,0,0,.5)" } }}>
        <DialogTitle sx={{ color: ivory, fontWeight: 800 }}>Delete chat history?</DialogTitle>
        <DialogContent sx={{ color: ivoryMuted }}>
          This permanently clears the messages and attachments in this chat for both people. You will remain friends.
          {deleteError && <Typography role="alert" sx={{ mt: 1.5, color: "#ff9b9b" }}>{deleteError?.data?.message || "Could not delete chat history. Please try again."}</Typography>}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button disabled={isDeleting} onClick={() => setDeleteHistoryOpen(false)} sx={{ color: champagneLight, fontWeight: 700 }}>Cancel</Button>
          <Button disabled={isDeleting} onClick={confirmDeleteHistory} variant="contained" sx={{ bgcolor: "#b94b58", "&:hover": { bgcolor: "#a63d4a" } }}>{isDeleting ? "Deleting…" : "Delete History"}</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={reportOpen} onClose={() => setReportOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, backdropFilter: "blur(22px)", border: "1px solid rgba(38,148,171,.28)", borderRadius: 4, boxShadow: "0 24px 70px rgba(0,0,0,.5)" } }}>
        <DialogTitle sx={{ color: ivory, fontWeight: 800, background: `linear-gradient(120deg,${oliveDeep},rgba(38,148,171,.18))`, borderBottom: "1px solid rgba(38,148,171,.18)" }}>Report this user</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {reportedUserId && <ReportUserForm userId={reportedUserId} username={otherUser?.username || otherUser?.name || ""} chatId={chatId} onSubmitted={() => setReportOpen(false)} />}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setReportOpen(false)} sx={{ color: champagneLight, fontWeight: 700 }}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default UserActions
