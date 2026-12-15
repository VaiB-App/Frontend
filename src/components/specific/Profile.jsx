import React, { useEffect, useState } from "react"
import {
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material"
import {
  AlternateEmail as UsernameIcon,
  CalendarMonth as CalendarIcon,
  Edit as EditIcon,
  Face as NameIcon,
  Notes as BioIcon,
  FiberManualRecord as StatusIcon,
  AutoAwesome as SparklesIcon,
} from "@mui/icons-material"
import moment from "moment"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { transformImage } from "../../lib/features"
import { getSocket } from "../../socket"
import { champagne, champagneLight, ivory, olive, oliveDark, oliveDeep, oliveLight, oliveSurface, sage } from "../../constants/color"

const Profile = ({ user }) => {
  const socket = getSocket()
  const navigate = useNavigate()
  const [isSocketConnected, setIsSocketConnected] = useState(socket?.connected ?? false)

  useEffect(() => {
    if (!socket) return undefined

    const handleConnect = () => setIsSocketConnected(true)
    const handleDisconnect = () => setIsSocketConnected(false)
    setIsSocketConnected(socket.connected)
    socket.on("connect", handleConnect)
    socket.on("disconnect", handleDisconnect)

    return () => {
      socket.off("connect", handleConnect)
      socket.off("disconnect", handleDisconnect)
    }
  }, [socket])

  const joinedDate = user?.createdAt ? moment(user.createdAt) : null

  return (
    <Box sx={{ height: "100%", overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: "rgba(38,148,171,.22) transparent" }}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: { xs: 2, lg: 2.3 },
            borderRadius: 4,
            color: ivory,
            background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`,
            border: "1px solid rgba(38,148,171,.17)",
            boxShadow: "0 20px 55px rgba(12,14,9,.3), inset 0 1px rgba(255,255,255,.045)",
            "&:before": {
              content: '""',
              position: "absolute",
              width: 220,
              height: 220,
              top: -145,
              right: -105,
              borderRadius: "50%",
              background: "rgba(38,148,171,.1)",
              filter: "blur(3px)",
              pointerEvents: "none",
            },
          }}
        >
          <Stack spacing={2.1} alignItems="center" sx={{ position: "relative" }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%">
              <Stack direction="row" alignItems="center" spacing={0.8}>
                <SparklesIcon sx={{ color: champagne, fontSize: 18 }} />
                <Typography variant="overline" sx={{ color: "rgba(135,206,235,.68)", fontWeight: 800, letterSpacing: ".15em", lineHeight: 1 }}>
                  PROFILE
                </Typography>
              </Stack>
              <Chip
                size="small"
                icon={<StatusIcon sx={{ fontSize: "9px !important", color: `${isSocketConnected ? "#5f9ea0 !important" : `${champagne} !important`}` }} />}
                label={isSocketConnected ? "Online" : "Reconnecting"}
                sx={{ height: 25, color: isSocketConnected ? "#c5d2a7" : champagneLight, bgcolor: isSocketConnected ? "rgba(95,158,160,.09)" : "rgba(38,148,171,.09)", border: `1px solid ${isSocketConnected ? "rgba(95,158,160,.2)" : "rgba(38,148,171,.2)"}`, fontWeight: 700, fontSize: 10.5, "& .MuiChip-label": { px: 0.8 } }}
              />
            </Stack>

            <Stack alignItems="center" spacing={1.2} sx={{ pt: 0.6 }}>
              <Box sx={{ p: "4px", borderRadius: "50%", background: `linear-gradient(140deg,${oliveLight},${champagne},${champagneLight})`, boxShadow: "0 0 34px rgba(38,148,171,.16)" }}>
                <Badge
                  overlap="circular"
                  variant="dot"
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  sx={{ "& .MuiBadge-badge": { width: 15, height: 15, borderRadius: "50%", bgcolor: isSocketConnected ? "#5f9ea0" : champagne, boxShadow: `0 0 0 4px ${oliveDeep}` } }}
                >
                  <Avatar src={transformImage(user?.avatar?.url, 240)} alt={user?.name || "Profile picture"} sx={{ width: 124, height: 124, border: `4px solid ${oliveDeep}`, bgcolor: olive, fontSize: 42, fontWeight: 800 }}>
                    {user?.name?.[0]?.toUpperCase() || user?.username?.[0]?.toUpperCase() || "V"}
                  </Avatar>
                </Badge>
              </Box>
              <Box textAlign="center" sx={{ maxWidth: "100%" }}>
                <Typography variant="h5" fontWeight={800} noWrap sx={{ color: ivory }}>{user?.name || "Your profile"}</Typography>
                <Typography noWrap sx={{ mt: 0.2, color: champagneLight, fontSize: 14 }}>@{user?.username || "username"}</Typography>
              </Box>
            </Stack>

            <Divider flexItem sx={{ borderColor: "rgba(38,148,171,.14)" }} />

            <Stack spacing={1.05} width="100%">
              <Typography variant="caption" sx={{ px: 0.2, color: "rgba(135,206,235,.54)", fontWeight: 800, letterSpacing: ".13em", textTransform: "uppercase" }}>
                About you
              </Typography>
              <ProfileDetail icon={<BioIcon />} label="Bio" value={user?.bio?.trim() || "Add a little about yourself"} multiline />
              <ProfileDetail icon={<NameIcon />} label="Name" value={user?.name || "Not set"} />
              <ProfileDetail icon={<UsernameIcon />} label="Username" value={user?.username ? `@${user.username}` : "Not set"} />
              <ProfileDetail
                icon={<CalendarIcon />}
                label="Joined"
                value={joinedDate ? joinedDate.format("MMM D, YYYY") : "Date unavailable"}
                secondary={joinedDate ? joinedDate.fromNow() : undefined}
              />
            </Stack>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate("/settings")}
              sx={{ mt: 0.3, py: 1, borderRadius: 2.5, color: champagneLight, borderColor: "rgba(38,148,171,.3)", textTransform: "none", fontWeight: 750, background: "rgba(38,148,171,.035)", "&:hover": { borderColor: "rgba(38,148,171,.58)", background: "rgba(38,148,171,.09)" } }}
            >
              Edit profile
            </Button>
          </Stack>
        </Paper>
      </motion.div>
    </Box>
  )
}

const ProfileDetail = ({ icon, label, value, secondary, multiline = false }) => (
  <Stack direction="row" spacing={1.1} alignItems="center" sx={{ p: 1.15, borderRadius: 2.5, background: "rgba(255,255,255,.035)", border: "1px solid rgba(38,148,171,.075)" }}>
    <Box sx={{ width: 34, height: 34, flexShrink: 0, borderRadius: 2, display: "grid", placeItems: "center", color: champagneLight, background: "rgba(38,148,171,.1)", "& svg": { fontSize: 18 } }}>
      {icon}
    </Box>
    <Box minWidth={0} flex={1}>
      <Typography variant="caption" sx={{ display: "block", color: "rgba(203,213,225,.5)", lineHeight: 1.3 }}>{label}</Typography>
      <Typography variant="body2" sx={{ color: "rgba(248,250,252,.92)", fontWeight: 650, lineHeight: 1.4, overflowWrap: "anywhere", ...(multiline ? { whiteSpace: "pre-wrap" } : {}) }}>
        {value}
      </Typography>
      {secondary && <Typography variant="caption" sx={{ color: "rgba(203,213,225,.48)" }}>{secondary}</Typography>}
    </Box>
  </Stack>
)

export default Profile
