


"use client"
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from "@mui/material"
import { Block as BlockIcon } from "@mui/icons-material"

const BlockedMessageAlert = ({ open, message, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { color: "white", background: "rgba(12,20,38,.9)", backdropFilter: "blur(22px)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 4, boxShadow: "0 24px 70px rgba(0,0,0,.5)" } }}>
      <DialogTitle sx={{ color: "white", background: "linear-gradient(120deg,rgba(16,185,129,.24),rgba(59,130,246,.22))", display: "flex", alignItems: "center", gap: 1, fontWeight: 800 }}>
        <BlockIcon />
        Message not sent
      </DialogTitle>
      <DialogContent sx={{ mt: 2 }}>
        <Typography variant="body1" sx={{ color: "rgba(255,255,255,.88)" }}>{message || "This chat is blocked, so your message was not sent."}</Typography>

        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,.62)" }}>
            Messages cannot be sent while either person has blocked the other.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained" sx={{ borderRadius: 3, background: "linear-gradient(120deg,#10b981,#3b82f6)" }}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default BlockedMessageAlert

