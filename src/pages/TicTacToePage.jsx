import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Paper, Stack, Typography } from "@mui/material"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import { useSelector } from "react-redux"
import { getSocket } from "../socket"

const glassPanel = {
  color: "white",
  background: "rgba(12, 20, 38, 0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.38)",
}

const TicTacToePage = () => {
  const { chatId } = useParams()
  const navigate = useNavigate()
  const socket = getSocket()
  const user = useSelector((state) => state.auth.user)
  const userId = String(user?._id || "")
  const [game, setGame] = useState(null)
  const [error, setError] = useState("")
  const [opponentLeft, setOpponentLeft] = useState(false)
  const [opponentClosedMatch, setOpponentClosedMatch] = useState(false)
  const leaveSent = useRef(false)

  const handleState = useCallback((state) => {
    if (String(state?.chatId) !== String(chatId)) return
    setGame(state)
    setError("")
    setOpponentLeft(false)
    setOpponentClosedMatch(false)
  }, [chatId])

  useEffect(() => {
    const handleEnded = (data) => {
      if (String(data?.chatId) !== String(chatId)) return
      setOpponentLeft(data.reason === "opponent-left")
      setOpponentClosedMatch(data.reason === "match-closed")
    }
    const handleError = (data) => {
      if (String(data?.chatId) === String(chatId)) setError(data.message || "Could not load this game.")
    }
    socket.on("game:state", handleState)
    socket.on("game:ended", handleEnded)
    socket.on("game:error", handleError)
    socket.emit("game:sync", { chatId })
    return () => {
      socket.off("game:state", handleState)
      socket.off("game:ended", handleEnded)
      socket.off("game:error", handleError)
    }
  }, [socket, chatId, handleState])

  const playerSign = game?.players?.[userId]
  const isMyTurn = game?.turn === userId
  const hasResult = game?.status === "finished"
  const winnerText = game?.winner === "draw"
    ? "It's a draw!"
    : game?.winner === userId
      ? "You won the match!"
      : "Your opponent won the match."
  const statusText = game?.status === "playing"
    ? (isMyTurn ? "Your turn" : "Waiting for your opponent's move")
    : winnerText
  const board = useMemo(() => game?.board || Array(9).fill(null), [game])
  const backToChat = () => {
    if (!leaveSent.current) {
      leaveSent.current = true
      socket.emit("game:leave", { chatId })
    }
    navigate(`/chat/${chatId}`)
  }

  const playAgain = () => {
    setOpponentLeft(false)
    socket.emit("game:restart", { chatId })
  }

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        minHeight: "100vh",
        p: { xs: 2, sm: 4 },
        color: "white",
        background: "radial-gradient(circle at 15% 15%, rgba(34,197,94,.28), transparent 32%), radial-gradient(circle at 85% 10%, rgba(59,130,246,.32), transparent 35%), linear-gradient(135deg, #101827, #172033 55%, #0c1220)",
      }}
    >
      <Paper sx={{ ...glassPanel, width: "min(100%, 500px)", p: { xs: 2.5, sm: 4 }, borderRadius: 5 }}>
        <Stack spacing={3} alignItems="center">
          <Button startIcon={<ArrowBackIcon />} onClick={backToChat} sx={{ alignSelf: "flex-start", color: "white", borderColor: "rgba(255,255,255,.35)" }} variant="outlined">
            Back to chat
          </Button>
          <Stack spacing={0.5} alignItems="center">
            <Typography variant="overline" sx={{ color: "#86efac", letterSpacing: 3 }}>LIVE CHAT GAME</Typography>
            <Typography variant="h3" fontWeight={800} sx={{ background: "linear-gradient(90deg,#86efac,#93c5fd)", backgroundClip: "text", color: "transparent" }}>Tic Tac Toe</Typography>
          </Stack>

          {error && <Typography role="alert" sx={{ color: "#fecaca", textAlign: "center" }}>{error}</Typography>}
          {!game && !error && <Typography sx={{ color: "rgba(255,255,255,.75)" }}>Connecting to the game…</Typography>}
          {game && !playerSign && <Typography role="alert" sx={{ color: "#fecaca" }}>You are not a player in this game.</Typography>}

          {game && playerSign && (
            <>
              <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="center">
                <Typography sx={{ ...glassPanel, px: 2, py: 0.8, borderRadius: 3, color: "#86efac", fontWeight: 800 }}>You · {playerSign}</Typography>
                <Typography sx={{ color: "rgba(255,255,255,.6)" }}>vs</Typography>
                <Typography sx={{ ...glassPanel, px: 2, py: 0.8, borderRadius: 3, color: "#93c5fd", fontWeight: 800 }}>Opponent · {playerSign === "X" ? "O" : "X"}</Typography>
              </Stack>
              <Typography variant="h6" aria-live="polite" sx={{ color: isMyTurn ? "#86efac" : "rgba(255,255,255,.82)" }}>{statusText}</Typography>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(76px, 104px))", gap: 10 }}>
                {board.map((cell, index) => (
                  <Button
                    key={index}
                    aria-label={`Square ${index + 1}${cell ? `: ${cell}` : ""}`}
                    onClick={() => socket.emit("game:move", { chatId, index })}
                    disabled={game.status !== "playing" || !isMyTurn || Boolean(cell)}
                    sx={{
                      ...glassPanel,
                      minWidth: 0,
                      width: "100%",
                      aspectRatio: "1",
                      fontSize: { xs: 40, sm: 52 },
                      fontWeight: 800,
                      borderRadius: 3,
                      color: game.winningLine?.includes(index) ? "#86efac" : cell === "X" ? "#93c5fd" : "#f9a8d4",
                      transition: "transform .15s ease, background .15s ease",
                      "&:hover": { ...glassPanel, transform: "translateY(-2px)", background: "rgba(255,255,255,.14)" },
                      "&.Mui-disabled": { ...glassPanel, color: cell === "X" ? "#93c5fd" : cell === "O" ? "#f9a8d4" : "rgba(255,255,255,.4)" },
                    }}
                  >
                    {cell || ""}
                  </Button>
                ))}
              </div>
            </>
          )}
        </Stack>
      </Paper>

      <Dialog open={hasResult || opponentLeft || opponentClosedMatch} onClose={opponentLeft || opponentClosedMatch ? backToChat : undefined} PaperProps={{ sx: { ...glassPanel, borderRadius: 4, minWidth: { sm: 380 } } }}>
        <DialogTitle sx={{ color: "white", textAlign: "center", fontWeight: 800 }}>
          {opponentLeft ? "Your opponent left the game" : opponentClosedMatch ? "Game closed" : game?.winner === "draw" ? "Match drawn" : game?.winner === userId ? "You won!" : "Match over"}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "rgba(255,255,255,.82)", textAlign: "center" }}>
            {opponentLeft ? "The other player left before the game ended." : opponentClosedMatch ? "Your opponent returned to the chat." : winnerText}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 1, pb: 2.5, px: 3 }}>
          {!opponentLeft && !opponentClosedMatch && <Button onClick={playAgain} variant="contained" sx={{ background: "linear-gradient(90deg,#22c55e,#3b82f6)", fontWeight: 700 }}>Play again</Button>}
          <Button onClick={backToChat} variant={opponentLeft || opponentClosedMatch ? "contained" : "outlined"} sx={{ color: "white", borderColor: "rgba(255,255,255,.4)" }}>Back to chat</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}

export default TicTacToePage
