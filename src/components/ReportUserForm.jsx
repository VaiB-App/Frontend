import { useState } from "react"
import { Button, Stack, TextField, Typography } from "@mui/material"
import toast from "react-hot-toast"
import { useSubmitUserReportMutation } from "../redux/api/api"

const ReportUserForm = ({ userId, username: initialUsername = "", chatId, onSubmitted }) => {
  const [username, setUsername] = useState(initialUsername)
  const [reason, setReason] = useState("")
  const [submitReport, { isLoading }] = useSubmitUserReportMutation()

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const result = await submitReport({ userId, username: userId ? undefined : username.trim(), reason: reason.trim(), chatId }).unwrap()
      toast.success(result.message || "Your report was submitted.")
      setReason("")
      onSubmitted?.(result)
    } catch (error) {
      toast.error(error?.data?.message || "Could not submit this report.")
    }
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit}>
      {userId ? (
        <Typography sx={{ color: "rgba(255,255,255,.76)" }}>Report {initialUsername ? `@${initialUsername}` : "this chat participant"}. You may report the same account once.</Typography>
      ) : (
        <TextField
          label="Username to report"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
          fullWidth
          sx={{ "& .MuiInputBase-root": { color: "white" }, "& .MuiInputLabel-root": { color: "rgba(255,255,255,.7)" }, "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,.25)" } }}
        />
      )}
      <TextField
        label="Why are you reporting this user?"
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        required
        multiline
        minRows={3}
        maxRows={6}
        inputProps={{ maxLength: 1000 }}
        helperText={`${reason.length}/1000`}
        sx={{ "& .MuiInputBase-root": { color: "white" }, "& .MuiInputLabel-root": { color: "rgba(255,255,255,.7)" }, "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,.25)" }, "& .MuiFormHelperText-root": { color: "rgba(255,255,255,.55)" } }}
      />
      <Button type="submit" variant="contained" disabled={isLoading || (!userId && !username.trim()) || !reason.trim()} sx={{ alignSelf: "flex-end", borderRadius: 3, background: "linear-gradient(90deg,#22c55e,#3b82f6)" }}>
        {isLoading ? "Submitting…" : "Submit report"}
      </Button>
    </Stack>
  )
}

export default ReportUserForm
