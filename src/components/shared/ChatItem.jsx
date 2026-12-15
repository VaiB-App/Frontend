import React, { memo } from "react"
import { Badge, Chip, Stack, Typography } from "@mui/material"
import { Link } from "../styles/StyledComponents"
import AvatarCard from "./AvatarCard"
import { motion } from "framer-motion"
import moment from "moment"
import { champagne, champagneLight, ivory, oliveDeep, sage } from "../../constants/color"

const ChatItem = ({
  avatar = [],
  name,
  chatId,
  groupChat = false,
  sameSender,
  isOnline,
  onlineCount = 0,
  unreadCount = 0,
  lastMessageAt,
  index = 0,
  handleDeleteChat,
}) => {
  const timestamp = lastMessageAt ? moment(lastMessageAt).fromNow() : ""

  const handleContextMenu = (event) => {
    event.preventDefault()
    handleDeleteChat?.(event, chatId, groupChat)
  }

  return (
    <Link
      to={`/chat/${chatId}`}
      onContextMenu={handleContextMenu}
      aria-current={sameSender ? "page" : undefined}
      sx={{ p: 0, display: "block", textDecoration: "none", color: "inherit", borderRadius: 3, outline: "none", "&:focus-visible": { boxShadow: `0 0 0 2px ${champagne}` } }}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, delay: Math.min(index * 0.025, 0.2) }}
        whileHover={{ y: -1 }}
        style={{ position: "relative" }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.35}
          sx={{
            position: "relative",
            minHeight: 76,
            px: 1.3,
            py: 1.15,
            borderRadius: 3,
            overflow: "hidden",
            border: `1px solid ${sameSender ? "rgba(38,148,171,.34)" : "transparent"}`,
            background: sameSender
              ? `linear-gradient(110deg,rgba(95,158,160,.2),rgba(38,148,171,.14))`
              : "rgba(255,255,255,.02)",
            transition: "background .2s ease, border-color .2s ease, transform .2s ease",
            "&:hover": { background: sameSender ? "rgba(95,158,160,.22)" : "rgba(255,255,255,.055)", borderColor: "rgba(38,148,171,.2)" },
            ...(sameSender ? { "&:before": { content: '""', position: "absolute", top: 12, bottom: 12, left: 0, width: 3, borderRadius: 4, bgcolor: champagne, boxShadow: "0 0 12px rgba(38,148,171,.42)" } } : {}),
          }}
        >
          <Badge
            overlap="circular"
            variant="dot"
            invisible={!isOnline}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            sx={{ flexShrink: 0, "& .MuiBadge-badge": { width: 11, height: 11, borderRadius: "50%", bgcolor: "#5f9ea0", boxShadow: `0 0 0 3px ${oliveDeep}, 0 0 12px rgba(95,158,160,.5)` } }}
          >
            <AvatarCard avatar={avatar} groupChat={groupChat} />
          </Badge>

          <Stack minWidth={0} flex={1} spacing={0.35}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={0.6}>
              <Typography noWrap fontWeight={unreadCount || sameSender ? 750 : 600} sx={{ minWidth: 0, color: sameSender ? ivory : "rgba(248,250,252,.92)", fontSize: 14.5 }}>
                {name || "Conversation"}
              </Typography>
              <Typography variant="caption" noWrap sx={{ flexShrink: 0, color: unreadCount ? champagneLight : "rgba(203,213,225,.46)", fontWeight: unreadCount ? 700 : 400, fontSize: 10.5 }}>
                {timestamp}
              </Typography>
            </Stack>

            {unreadCount > 0 && (
              <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={0.8}>
                {unreadCount > 0 && (
                  <Chip
                    size="small"
                    label={unreadCount > 99 ? "99+" : unreadCount}
                    sx={{ height: 21, minWidth: 21, borderRadius: 5, color: oliveDeep, bgcolor: champagneLight, fontWeight: 800, fontSize: 10.5, "& .MuiChip-label": { px: 0.75 } }}
                  />
                )}
              </Stack>
            )}
            {groupChat && onlineCount > 0 && (
              <Typography variant="caption" sx={{ color: sage, lineHeight: 1.2 }}>{onlineCount} online</Typography>
            )}
          </Stack>
        </Stack>
      </motion.div>
    </Link>
  )
}

export default memo(ChatItem)
