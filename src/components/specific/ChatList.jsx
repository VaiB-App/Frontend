import { useMemo, useState } from "react"
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material"
import { Add, ChatBubbleOutline, Groups2, Search, Tune } from "@mui/icons-material"
import ChatItem from "../shared/ChatItem"
import { champagne, champagneLight, ivory, oliveDark, oliveDeep, oliveSurface } from "../../constants/color"

const filters = [
  { id: "all", label: "All chats" },
  { id: "unread", label: "Unread" },
  { id: "groups", label: "Groups" },
]

const ChatList = ({
  w = "100%",
  chats = [],
  chatId,
  onlineUsers = [],
  newMessagesAlert = [],
  handleDeleteChat,
  onStartChat,
}) => {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")

  const unreadByChat = useMemo(
    () => new Map((newMessagesAlert || []).map(({ chatId: id, count }) => [String(id), count || 0])),
    [newMessagesAlert],
  )
  const unreadCount = [...unreadByChat.values()].reduce((total, count) => total + count, 0)
  const onlineSet = useMemo(() => new Set(onlineUsers.map((id) => String(id?._id ?? id))), [onlineUsers])

  const visibleChats = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase()
    return chats.filter((chat) => {
      const unread = (unreadByChat.get(String(chat._id)) || 0) > 0
      if (filter === "unread" && !unread) return false
      if (filter === "groups" && !chat.groupChat) return false
      return !normalizedSearch || chat.name?.toLocaleLowerCase().includes(normalizedSearch)
    })
  }, [chats, filter, search, unreadByChat])

  const totalOnline = chats.reduce((total, chat) => {
    if (chat.groupChat) return total
    return total + (chat.members || []).some((member) => onlineSet.has(String(member?._id ?? member)))
  }, 0)

  return (
    <Box
      sx={{
        width: w,
        height: "100%",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        color: ivory,
        background: `radial-gradient(ellipse at 10% 0%, rgba(38,148,171,.1), transparent 36%), linear-gradient(160deg,${oliveDark} 0%,${oliveDeep} 54%,${oliveSurface} 100%)`,
        borderRight: "1px solid rgba(38,148,171,.16)",
      }}
    >
      <Stack spacing={2.2} sx={{ px: 2.2, pt: 2.4, pb: 1.8 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: "rgba(226,232,240,.62)" }}>
            {chats.length} conversation{chats.length === 1 ? "" : "s"}
          </Typography>
          <Stack direction="row" alignItems="center" spacing={0.7}>
            <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#5f9ea0", boxShadow: "0 0 12px rgba(95,158,160,.55)" }} />
            <Typography variant="caption" sx={{ color: "rgba(226,232,240,.7)" }}>{totalOnline} online</Typography>
          </Stack>
        </Stack>

        <TextField
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search conversations"
          size="small"
          fullWidth
          inputProps={{ "aria-label": "Search conversations" }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><Search sx={{ color: "rgba(135,206,235,.78)", fontSize: 20 }} /></InputAdornment>,
            endAdornment: search ? <InputAdornment position="end"><IconButton size="small" aria-label="Clear search" onClick={() => setSearch("")} sx={{ color: "rgba(248,250,252,.65)" }}>x</IconButton></InputAdornment> : null,
          }}
          sx={{
            "& .MuiOutlinedInput-root": { color: ivory, borderRadius: 3, bgcolor: "rgba(255,255,255,.045)", "& fieldset": { borderColor: "rgba(38,148,171,.13)" }, "&:hover fieldset": { borderColor: "rgba(38,148,171,.34)" }, "&.Mui-focused fieldset": { borderColor: "rgba(38,148,171,.65)" }, "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(38,148,171,.08)" } },
            "& input::placeholder": { color: "rgba(226,232,240,.46)", opacity: 1 },
          }}
        />

        <Stack direction="row" spacing={0.8} sx={{ overflowX: "auto", flexWrap: "nowrap", pb: 0.3, scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
          {filters.map((item) => {
            const selected = filter === item.id
            return (
              <Button
                key={item.id}
                size="small"
                onClick={() => setFilter(item.id)}
                startIcon={item.id === "groups" ? <Groups2 sx={{ fontSize: "17px !important" }} /> : item.id === "unread" ? <Tune sx={{ fontSize: "17px !important" }} /> : null}
                sx={{
                  minWidth: 0,
                  px: 1.25,
                  borderRadius: 2.5,
                  textTransform: "none",
                  whiteSpace: "nowrap",
                  fontSize: 12,
                  fontWeight: 700,
                  color: selected ? oliveDark : "rgba(226,232,240,.72)",
                  background: selected ? `linear-gradient(100deg,${champagneLight},${champagne})` : "rgba(255,255,255,.045)",
                  border: `1px solid ${selected ? "rgba(135,206,235,.72)" : "rgba(255,255,255,.07)"}`,
                  "&:hover": { background: selected ? `linear-gradient(100deg,${champagneLight},${champagne})` : "rgba(255,255,255,.085)" },
                }}
              >
                {item.label}{item.id === "unread" && unreadCount > 0 ? ` | ${unreadCount}` : ""}
              </Button>
            )
          })}
        </Stack>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={1} sx={{ px: 2.3, pb: 1.1 }}>
        <ChatBubbleOutline sx={{ color: champagne, fontSize: 17 }} />
        <Typography variant="caption" fontWeight={800} sx={{ color: "rgba(226,232,240,.66)", letterSpacing: ".12em", textTransform: "uppercase" }}>
          Recent chats
        </Typography>
      </Stack>

      <Stack spacing={0.55} sx={{ flex: 1, minHeight: 0, overflowY: "auto", px: 1.1, pb: 1.5, scrollbarWidth: "thin", scrollbarColor: "rgba(38,148,171,.25) transparent" }}>
        {visibleChats.map((chat, index) => {
          const unread = unreadByChat.get(String(chat._id)) || 0
          const onlineCount = (chat.members || []).filter((member) => onlineSet.has(String(member?._id ?? member))).length
          return (
            <ChatItem
              key={chat._id}
              index={index}
              chatId={chat._id}
              name={chat.name}
              avatar={chat.avatar}
              groupChat={chat.groupChat}
              sameSender={String(chatId) === String(chat._id)}
              isOnline={!chat.groupChat && onlineCount > 0}
              onlineCount={onlineCount}
              unreadCount={unread}
              lastMessageAt={chat.lastMessage?.createdAt}
              handleDeleteChat={handleDeleteChat}
            />
          )
        })}

        {visibleChats.length === 0 && (
          <Paper elevation={0} sx={{ mt: 1, mx: 0.6, p: 2.2, borderRadius: 4, textAlign: "center", color: "rgba(248,250,252,.8)", background: "rgba(255,255,255,.035)", border: "1px solid rgba(38,148,171,.1)" }}>
            <ChatBubbleOutline sx={{ fontSize: 30, color: champagne, mb: 0.8 }} />
            <Typography fontWeight={700}>{search ? "No conversations found" : filter === "unread" ? "All caught up" : filter === "groups" ? "No groups yet" : "Your chat list is empty"}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: "rgba(224,242,243,.55)" }}>
              {search ? "Try another name." : filter === "unread" ? "There are no unread messages." : "Start a conversation and it will appear here."}
            </Typography>
            {!search && filter === "all" && (
              <Button onClick={onStartChat} size="small" startIcon={<Add />} sx={{ mt: 1.2, color: champagneLight, textTransform: "none", fontWeight: 700 }}>
                Find someone to chat with
              </Button>
            )}
          </Paper>
        )}
      </Stack>
    </Box>
  )
}

export default ChatList
