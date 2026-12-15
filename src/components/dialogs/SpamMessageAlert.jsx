"use client"
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box, Avatar } from "@mui/material"
import { WarningAmber } from "@mui/icons-material"
import { champagneLight, ivory, ivoryMuted, oliveDark, oliveSurface } from "../../constants/color"

const SpamMessageAlert = ({ open, onIgnore, onBlock, message, sender }) => {
  const handleIgnore = (event) => {
    event?.preventDefault()
    event?.stopPropagation()
    onIgnore?.()
  }

  const handleBlock = (event) => {
    event?.preventDefault()
    event?.stopPropagation()
    onBlock?.()
  }

  return (
    <Dialog open={open} onClose={handleIgnore} maxWidth="sm" fullWidth PaperProps={{ sx: { color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, border: "1px solid rgba(242,139,130,.42)", borderRadius: 4, boxShadow: "0 26px 76px rgba(0,0,0,.55)", overflow: "hidden" } }}>
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 3, py: 2.2, color: "white", background: "linear-gradient(110deg,rgba(173,55,54,.48),rgba(12,20,38,.3))", borderBottom: "1px solid rgba(242,139,130,.25)" }}>
        <Box sx={{ width: 46, height: 46, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: 2.5, color: "#ffd5cf", bgcolor: "rgba(242,139,130,.18)", border: "1px solid rgba(242,139,130,.4)" }}>
          <WarningAmber sx={{ fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="overline" sx={{ display: "block", color: "#ffc4bb", fontWeight: 900, letterSpacing: ".16em", lineHeight: 1.4 }}>SAFETY ALERT</Typography>
          <Typography variant="h6" sx={{ fontWeight: 900, lineHeight: 1.25 }}>Potential spam detected</Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ pt: 2.5, pb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2, p: 1.3, borderRadius: 2.5, bgcolor: "rgba(255,255,255,.045)", border: "1px solid rgba(38,148,171,.18)" }}>
          <Avatar sx={{ mr: 1.4, bgcolor: "#5f9ea0", color: "white", border: "2px solid rgba(135,206,235,.4)" }}>{sender?.name?.[0] || "U"}</Avatar>
          <Box>
            <Typography variant="caption" sx={{ color: ivoryMuted }}>MESSAGE FROM</Typography>
            <Typography variant="subtitle1" sx={{ color: ivory, fontWeight: 750, lineHeight: 1.3 }}>{sender?.name || "Unknown User"}</Typography>
          </Box>
        </Box>

        <Typography variant="body1" sx={{ mb: 1.5, color: "rgba(247,247,247,.9)", fontWeight: 650 }}>
          This message was flagged as possible spam. Review it before deciding how to respond.
        </Typography>

        <Box sx={{ background: "rgba(12,20,38,.58)", p: 1.8, borderRadius: 2.5, mb: 1.7, borderLeft: "4px solid #f28b82", borderTop: "1px solid rgba(242,139,130,.18)", borderRight: "1px solid rgba(242,139,130,.18)", borderBottom: "1px solid rgba(242,139,130,.18)" }}>
          <Typography variant="caption" sx={{ display: "block", mb: 0.5, color: "#ffc4bb", fontWeight: 800, letterSpacing: ".08em" }}>FLAGGED MESSAGE</Typography>
          <Typography variant="body2" sx={{ color: "rgba(247,247,247,.86)", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {message?.length > 100 ? `${message.substring(0, 100)}...` : message}
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ color: ivoryMuted }}>
          Blocking this user will prevent them from sending you messages in the future.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1.5, gap: 1 }}>
        <Button type="button" onClick={handleIgnore} variant="outlined" sx={{ color: ivory, borderColor: "rgba(135,206,235,.38)", borderRadius: 2.5, px: 2, textTransform: "none", fontWeight: 700, "&:hover": { borderColor: champagneLight, bgcolor: "rgba(38,148,171,.1)" } }}>
          Ignore
        </Button>
        <Button type="button" onClick={handleBlock} variant="contained" sx={{ color: "white", bgcolor: "#b84d4a", borderRadius: 2.5, px: 2, textTransform: "none", fontWeight: 800, boxShadow: "0 8px 20px rgba(184,77,74,.28)", "&:hover": { bgcolor: "#a53e3b" } }}>
          Report and Block User
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default SpamMessageAlert
