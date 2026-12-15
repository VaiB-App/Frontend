import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import toast from "react-hot-toast"
import {
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  InputAdornment,
  Paper,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material"
import {
  Block as BlockIcon,
  CameraAlt as CameraIcon,
  Flag as FlagIcon,
  Person as PersonIcon,
  RestartAlt as ResetIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material"
import BlockedUsersList from "../components/BlockedUsersList"
import ReportUserForm from "../components/ReportUserForm"
import AppLayout from "../components/layout/AppLayout"
import { useUpdateMyProfileMutation } from "../redux/api/api"
import { userExists } from "../redux/reducers/auth"
import { champagne, champagneLight, ivory, olive, oliveDark, oliveDeep, oliveLight, oliveSurface } from "../constants/color"

const profileFieldSx = {
  "& .MuiInputLabel-root": { color: "rgba(247,247,247,.68)" },
  "& .MuiInputLabel-root.Mui-focused": { color: champagneLight },
  "& .MuiInputBase-root": { color: ivory, borderRadius: 2.5, background: "rgba(28,28,28,.34)" },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(38,148,171,.28)" },
  "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(38,148,171,.5)" },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#2694ab" },
  "& .MuiFormHelperText-root": { color: "rgba(247,247,247,.55)" },
}

const Settings = () => {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const [tab, setTab] = useState(0)
  const [username, setUsername] = useState(user?.username || "")
  const [bio, setBio] = useState(user?.bio || "")
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar?.url || "")
  const [updateProfile, { isLoading }] = useUpdateMyProfileMutation()
  const hasChanges = username !== (user?.username || "") || bio !== (user?.bio || "") || Boolean(avatarFile)

  useEffect(() => {
    setUsername(user?.username || "")
    setBio(user?.bio || "")
    setAvatarPreview(user?.avatar?.url || "")
  }, [user])

  useEffect(() => {
    if (!avatarFile) return undefined
    const previewUrl = URL.createObjectURL(avatarFile)
    setAvatarPreview(previewUrl)
    return () => URL.revokeObjectURL(previewUrl)
  }, [avatarFile])

  const saveProfile = async (event) => {
    event.preventDefault()
    const trimmedUsername = username.trim()
    if (!trimmedUsername) return toast.error("Username is required")

    const formData = new FormData()
    formData.append("username", trimmedUsername)
    formData.append("bio", bio)
    if (avatarFile) formData.append("avatar", avatarFile)

    try {
      const result = await updateProfile(formData).unwrap()
      dispatch(userExists(result.user))
      setAvatarFile(null)
      toast.success(result.message || "Profile updated")
    } catch (error) {
      toast.error(error?.data?.message || "Could not update your profile")
    }
  }

  const discardChanges = () => {
    setUsername(user?.username || "")
    setBio(user?.bio || "")
    setAvatarFile(null)
    setAvatarPreview(user?.avatar?.url || "")
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 2, md: 4 }, height: "100%", overflowY: "auto" }}>
      <Paper elevation={8} sx={{ borderRadius: 4, overflow: "hidden", background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, color: ivory, border: "1px solid rgba(38,148,171,.2)", boxShadow: "0 18px 50px rgba(12,20,38,.3)" }}>
        <Box sx={{ p: 2.5, color: ivory, background: `linear-gradient(105deg,${oliveDark},${oliveDeep})`, borderBottom: "1px solid rgba(38,148,171,.2)" }}>
          <Typography variant="h5" fontWeight={800} display="flex" alignItems="center" gap={1}>
            <SettingsIcon /> Settings
          </Typography>
        </Box>

        <Tabs value={tab} onChange={(_event, value) => setTab(value)} variant="fullWidth" sx={{ borderBottom: "1px solid rgba(38,148,171,.16)", "& .MuiTab-root": { color: "rgba(247,247,247,.62)", fontWeight: 700, minHeight: 58 }, "& .Mui-selected": { color: `${champagneLight} !important` }, "& .MuiTabs-indicator": { height: 3, borderRadius: 3, background: `linear-gradient(90deg,${olive},${champagne})` } }}>
          <Tab icon={<PersonIcon />} label="Profile" />
          <Tab icon={<BlockIcon />} label="Blocked users" />
          <Tab icon={<FlagIcon />} label="Report a user" />
        </Tabs>

        {tab === 0 ? (
          <Box component="form" onSubmit={saveProfile} sx={{ p: { xs: 2, sm: 3, md: 4 }, background: "radial-gradient(ellipse at 100% 0%,rgba(38,148,171,.06),transparent 36%)" }}>
            <Stack spacing={0.7} sx={{ mb: 2.6 }}>
              <Typography variant="overline" sx={{ color: champagneLight, fontWeight: 800, letterSpacing: ".17em" }}>ACCOUNT DETAILS</Typography>
              <Typography variant="h5" fontWeight={800}>Make it yours</Typography>
              <Typography variant="body2" sx={{ color: "rgba(247,247,247,.66)" }}>Personalize how you appear to people you chat with.</Typography>
            </Stack>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(220px,.8fr) minmax(0,1.5fr)" }, gap: 2.2, alignItems: "stretch" }}>
              <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3 }, borderRadius: 4, textAlign: "center", color: ivory, background: `linear-gradient(155deg,${oliveDeep},rgba(255,255,255,.035))`, border: "1px solid rgba(38,148,171,.18)", boxShadow: "inset 0 1px rgba(255,255,255,.04)" }}>
                <Stack alignItems="center" spacing={1.6}>
                  <Box sx={{ p: "4px", borderRadius: "50%", background: `linear-gradient(135deg,${oliveLight},${champagne},${champagneLight})`, boxShadow: "0 0 28px rgba(38,148,171,.18)" }}>
                    <Avatar src={avatarPreview} alt={user?.username} sx={{ width: 126, height: 126, border: `4px solid ${oliveDark}`, bgcolor: olive, fontSize: 42, fontWeight: 700 }}>
                      {user?.username?.[0]?.toUpperCase()}
                    </Avatar>
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={800}>{user?.name || username || "Your profile"}</Typography>
                    <Typography sx={{ color: champagneLight, fontSize: 14 }}>@{username || "username"}</Typography>
                  </Box>
                  <Divider flexItem sx={{ borderColor: "rgba(38,148,171,.15)" }} />
                  <Typography variant="body2" sx={{ minHeight: 42, color: "rgba(247,247,247,.72)", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                    {bio.trim() || "Add a short bio so friends know a little more about you."}
                  </Typography>
                  <Button component="label" fullWidth variant="outlined" startIcon={<CameraIcon />} sx={{ mt: 0.5, py: 1, color: champagneLight, borderColor: "rgba(38,148,171,.38)", borderRadius: 2.5, textTransform: "none", fontWeight: 700, "&:hover": { borderColor: champagne, bgcolor: "rgba(38,148,171,.1)" } }}>
                    Update profile photo
                    <input hidden type="file" accept="image/*" onChange={(event) => setAvatarFile(event.target.files?.[0] || null)} />
                  </Button>
                  <Typography variant="caption" sx={{ color: "rgba(247,247,247,.52)" }}>A clear photo makes chats feel more personal.</Typography>
                </Stack>
              </Paper>

              <Paper elevation={0} sx={{ p: { xs: 2, sm: 2.6 }, borderRadius: 4, color: ivory, background: "rgba(255,255,255,.035)", border: "1px solid rgba(38,148,171,.14)" }}>
                <Stack spacing={2.2}>
                  <Box>
                    <Typography fontWeight={750}>Profile information</Typography>
                    <Typography variant="body2" sx={{ mt: 0.4, color: "rgba(247,247,247,.58)" }}>Your username helps people find and recognize you.</Typography>
                  </Box>
                  <TextField
                    fullWidth
                    label="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    inputProps={{ minLength: 3, maxLength: 30 }}
                    helperText="Use 3 to 30 characters."
                    InputProps={{ startAdornment: <InputAdornment position="start"><Typography sx={{ color: champagneLight, fontWeight: 700 }}>@</Typography></InputAdornment> }}
                    sx={profileFieldSx}
                  />
                  <TextField
                    fullWidth
                    label="Bio"
                    value={bio}
                    onChange={(event) => setBio(event.target.value)}
                    multiline
                    minRows={4}
                    inputProps={{ maxLength: 300 }}
                    helperText={`${bio.length}/300 characters`}
                    sx={profileFieldSx}
                  />
                  <Divider sx={{ borderColor: "rgba(38,148,171,.13)" }} />
                  <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={1.2} justifyContent="space-between">
                    <Button type="button" onClick={discardChanges} disabled={!hasChanges || isLoading} startIcon={<ResetIcon />} sx={{ color: "rgba(247,247,247,.68)", textTransform: "none", fontWeight: 700 }}>
                      Discard changes
                    </Button>
                    <Button type="submit" variant="contained" disabled={isLoading || !hasChanges} sx={{ px: 3, py: 1.1, borderRadius: 2.5, color: oliveDark, background: `linear-gradient(100deg,${champagneLight},${champagne})`, fontWeight: 800, textTransform: "none", boxShadow: "0 8px 22px rgba(38,148,171,.2)", "&:hover": { background: `linear-gradient(100deg,${oliveLight},${champagneLight})` } }}>
                      {isLoading ? "Saving..." : "Save profile"}
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            </Box>
          </Box>
        ) : tab === 1 ? (
          <Box sx={{ p: 2 }}>
            <BlockedUsersList open onClose={() => setTab(0)} />
          </Box>
        ) : (
          <Box sx={{ p: { xs: 2.5, md: 4 } }}>
            <Stack spacing={2}>
              <Typography variant="h6" fontWeight={700}>Report an account</Typography>
              <Typography sx={{ color: "rgba(247,247,247,.68)" }}>
                Reports are reviewed and limited to one report per reporting account for each user. An account is suspended for one week after it receives reports from more than five different users.
              </Typography>
              <Divider sx={{ borderColor: "rgba(38,148,171,.14)" }} />
              <ReportUserForm />
            </Stack>
          </Box>
        )}
      </Paper>
    </Container>
  )
}

export default AppLayout()(Settings)
