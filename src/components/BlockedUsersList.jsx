import { useEffect, useRef, useState } from "react"
import { Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemText, ListItemAvatar, Avatar, Button, Typography, Box } from "@mui/material"
import { Block as BlockIcon, PersonOff as PersonOffIcon } from "@mui/icons-material"
import { getSocket } from "../socket"
import { GET_BLOCKED_USERS, UNBLOCK_USER } from "../constants/events"
import toast from "react-hot-toast"
import { champagne, champagneLight, ivory, ivoryMuted, oliveDark, oliveSurface } from "../constants/color"

const BlockedUsersList = ({ open, onClose, onUnblocked }) => {
  const socket = getSocket()
  const [blockedUsers, setBlockedUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [pendingUnblock, setPendingUnblock] = useState(null)
  const pendingUnblockRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setLoading(true)

    const handleBlockedUsersResponse = (data) => {
      setBlockedUsers(data?.blockedUsers || [])
      setLoading(false)
    }
    const handleUnblocked = (data) => {
      if (String(data?.userId) !== String(pendingUnblockRef.current)) return
      pendingUnblockRef.current = null
      setPendingUnblock(null)
      if (!data.success) {
        toast.error(data.message || "Could not unblock this user.")
        return
      }
      setBlockedUsers((previous) => previous.filter((blockedUser) => String(blockedUser._id) !== String(data.userId)))
      onUnblocked?.(data.userId)
      toast.success(data.message || "User unblocked successfully")
    }
    const requestBlockedUsers = () => socket.emit(GET_BLOCKED_USERS)
    const handleDisconnect = () => {
      pendingUnblockRef.current = null
      setPendingUnblock(null)
    }

    socket.on("blocked-users-response", handleBlockedUsersResponse)
    socket.on("user-unblocked", handleUnblocked)
    socket.on("connect", requestBlockedUsers)
    socket.on("disconnect", handleDisconnect)
    requestBlockedUsers()

    return () => {
      socket.off("blocked-users-response", handleBlockedUsersResponse)
      socket.off("user-unblocked", handleUnblocked)
      socket.off("connect", requestBlockedUsers)
      socket.off("disconnect", handleDisconnect)
    }
  }, [open, socket])

  const handleUnblock = (userId) => {
    if (pendingUnblockRef.current) return
    pendingUnblockRef.current = userId
    setPendingUnblock(userId)
    socket.emit(UNBLOCK_USER, { userId })
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, border: "1px solid rgba(38,148,171,.28)", borderRadius: 4, boxShadow: "0 24px 70px rgba(0,0,0,.48)", backdropFilter: "blur(20px)" } }}>
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.2, color: ivory, background: "linear-gradient(110deg,#1c1c1c,#2C4950)", borderBottom: "1px solid rgba(38,148,171,.2)" }}>
        <Box sx={{ width: 38, height: 38, display: "grid", placeItems: "center", borderRadius: 2, color: champagneLight, bgcolor: "rgba(38,148,171,.16)" }}>
          <BlockIcon fontSize="small" />
        </Box>
        <Box>
          <Typography fontWeight={800}>Blocked users</Typography>
          <Typography variant="caption" sx={{ color: ivoryMuted }}>Manage who can contact you</Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ pt: 2.2, minHeight: 120 }}>
        {loading ? (
          <Typography sx={{ color: ivoryMuted, py: 1 }}>Loading blocked users...</Typography>
        ) : blockedUsers.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <PersonOffIcon sx={{ fontSize: 54, color: champagne, mb: 1.2 }} />
            <Typography variant="body1" fontWeight={700}>Your blocked list is clear</Typography>
            <Typography variant="body2" sx={{ color: ivoryMuted, mt: 0.5 }}>People you block will appear here.</Typography>
          </Box>
        ) : (
          <List sx={{ display: "grid", gap: 1, p: 0 }}>
            {blockedUsers.map((user) => (
              <ListItem key={user._id} secondaryAction={
                <Button 
                  variant="outlined" 
                  size="small" 
                  disabled={String(pendingUnblock) === String(user._id)}
                  onClick={() => handleUnblock(user._id)}
                  sx={{ color: champagneLight, borderColor: "rgba(38,148,171,.42)", borderRadius: 2, textTransform: "none", fontWeight: 700, "&:hover": { borderColor: champagne, bgcolor: "rgba(38,148,171,.12)" } }}
                >
                  {String(pendingUnblock) === String(user._id) ? "Unblocking..." : "Unblock"}
                </Button>
              } sx={{ py: 1.1, px: 1.3, borderRadius: 2.5, bgcolor: "rgba(255,255,255,.045)", border: "1px solid rgba(38,148,171,.14)", "&:hover": { bgcolor: "rgba(38,148,171,.09)" } }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "#5f9ea0", color: "white", border: "2px solid rgba(135,206,235,.42)" }}>{user.name?.[0] || "U"}</Avatar>
                </ListItemAvatar>
                <ListItemText 
                  primary={user.name} 
                  secondary={user.email || undefined} 
                  primaryTypographyProps={{ sx: { color: ivory, fontWeight: 700 } }}
                  secondaryTypographyProps={{ sx: { color: ivoryMuted } }}
                />
              </ListItem>
            ))}
          </List>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 2.5, pb: 2 }}>
        <Button onClick={onClose} sx={{ color: champagneLight, fontWeight: 700, textTransform: "none" }}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}

export default BlockedUsersList
