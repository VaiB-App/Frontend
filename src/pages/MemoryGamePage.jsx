import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Paper, Stack, Typography } from "@mui/material"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import { useSelector } from "react-redux"
import { getSocket } from "../socket"

const glass = {
  color: "white",
  background: "rgba(12, 20, 38, 0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.38)",
}

const MemoryGamePage = () => {
  const { chatId } = useParams()
  const navigate = useNavigate()
  const socket = getSocket()
  const user = useSelector((state) => state.auth.user)
  const userId = String(user?._id || "")
  const [game, setGame] = useState(null)
  const [error, setError] = useState("")
  const [opponentExit, setOpponentExit] = useState("")
  const leaveSent = useRef(false)

  const handleState = useCallback((state) => {
    if (String(state?.chatId) !== String(chatId)) return
    setGame(state)
    setError("")
    setOpponentExit("")
  }, [chatId])

  useEffect(() => {
    const onEnded = (data) => {
      if (String(data?.chatId) === String(chatId) && data.gameType === "memory") setOpponentExit(data.reason || "opponent-left")
    }
    const onError = (data) => {
      if (String(data?.chatId) === String(chatId) && data.gameType === "memory") setError(data.message || "Could not load the memory game.")
    }
    socket.on("memory:state", handleState)
    socket.on("game:ended", onEnded)
    socket.on("game:error", onError)
    socket.emit("memory:sync", { chatId })
    return () => {
      socket.off("memory:state", handleState)
      socket.off("game:ended", onEnded)
      socket.off("game:error", onError)
    }
  }, [socket, chatId, handleState])

  const playerSign = game?.players?.[userId]
  const isMyTurn = game?.turn === userId
  const finished = game?.status === "finished"
  const winnerText = game?.winner === "draw"
    ? "It's a tie!"
    : game?.winner === userId
      ? "You won the Memory Game!"
      : "Your opponent won the Memory Game."
  const statusText = finished ? winnerText : isMyTurn ? "Your turn: find a matching pair" : "Opponent's turn"
  const backToChat = () => {
    if (!leaveSent.current) {
      leaveSent.current = true
      socket.emit("memory:leave", { chatId })
    }
    navigate(`/chat/${chatId}`)
  }
  const playAgain = () => {
    setOpponentExit("")
    socket.emit("memory:restart", { chatId })
  }
  const revealed = useMemo(() => new Set([...(game?.matchedIndices || []), ...(game?.flippedIndices || [])]), [game])
  const cardCount = game?.deck?.length || 16

  return (
    <Stack alignItems="center" justifyContent="center" sx={{ minHeight: "100vh", p: { xs: 1.5, sm: 3 }, color: "white", background: "radial-gradient(circle at 15% 15%, rgba(34,197,94,.28), transparent 32%), radial-gradient(circle at 85% 10%, rgba(59,130,246,.32), transparent 35%), linear-gradient(135deg, #101827, #172033 55%, #0c1220)" }}>
      <Paper sx={{ ...glass, width: "min(100%, 720px)", p: { xs: 2, sm: 3.5 }, borderRadius: 5 }}>
        <Stack spacing={2.5} alignItems="center">
          <Button startIcon={<ArrowBackIcon />} onClick={backToChat} variant="outlined" sx={{ alignSelf: "flex-start", color: "white", borderColor: "rgba(255,255,255,.35)" }}>Back to chat</Button>
          <Stack alignItems="center" spacing={0.4}>
            <Typography variant="overline" sx={{ color: "#86efac", letterSpacing: 3 }}>LIVE CHAT GAME</Typography>
            <Typography variant="h3" fontWeight={800} sx={{ background: "linear-gradient(90deg,#86efac,#93c5fd)", backgroundClip: "text", color: "transparent", textAlign: "center" }}>Memory Match</Typography>
          </Stack>
          {error && <Typography role="alert" sx={{ color: "#fecaca" }}>{error}</Typography>}
          {!game && !error && <Typography sx={{ color: "rgba(255,255,255,.75)" }}>Connecting to the game…</Typography>}
          {game && playerSign && (
            <>
              <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                {Object.entries(game.players).map(([id, sign]) => (
                  <Typography key={id} sx={{ ...glass, px: 1.6, py: 0.7, borderRadius: 3, color: id === userId ? "#86efac" : "#93c5fd", fontWeight: 700 }}>
                    {id === userId ? "You" : "Opponent"} · {sign} · {game.scores?.[id] || 0} pairs
                  </Typography>
                ))}
              </Stack>
              <Typography variant="h6" aria-live="polite" sx={{ color: isMyTurn ? "#86efac" : "rgba(255,255,255,.85)" }}>{statusText}</Typography>
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(4, minmax(52px, 1fr))", gap: "clamp(6px, 2vw, 12px)" }}>
                {Array.from({ length: cardCount }, (_, index) => {
                  const isOpen = revealed.has(index)
                  const isMatched = game.matchedIndices?.includes(index)
                  return (
                    <button
                      key={index}
                      type="button"
                      aria-label={isOpen ? `Card ${index + 1}, image ${game.deck[index]}` : `Face-down card ${index + 1}`}
                      onClick={() => socket.emit("memory:flip", { chatId, index })}
                      disabled={!isMyTurn || game.status !== "playing" || game.resolving || isOpen}
                      style={{
                        aspectRatio: "1",
                        padding: 5,
                        cursor: !isMyTurn || game.resolving || isOpen ? "default" : "pointer",
                        borderRadius: 14,
                        border: isMatched ? "2px solid rgba(134,239,172,.85)" : "1px solid rgba(255,255,255,.25)",
                        background: isOpen ? "rgba(255,255,255,.92)" : "linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.06))",
                        boxShadow: isMatched ? "0 0 18px rgba(34,197,94,.28)" : "0 8px 24px rgba(0,0,0,.2)",
                        backdropFilter: "blur(10px)",
                        transition: "transform .15s ease, background .2s ease",
                      }}
                    >
                      {isOpen ? <img src={`/memory-cards/img-${game.deck[index]}.png`} alt={`Memory card ${game.deck[index]}`} style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} /> : <span style={{ color: "white", fontSize: "clamp(22px, 6vw, 38px)", fontWeight: 800 }}>?</span>}
                    </button>
                  )
                })}
              </div>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,.6)" }}>Turn stays with you when you find a pair.</Typography>
            </>
          )}
        </Stack>
      </Paper>

      <Dialog open={finished || Boolean(opponentExit)} onClose={opponentExit ? backToChat : undefined} PaperProps={{ sx: { ...glass, borderRadius: 4, minWidth: { sm: 380 } } }}>
        <DialogTitle sx={{ color: "white", textAlign: "center", fontWeight: 800 }}>
          {opponentExit === "opponent-left" ? "Your opponent left the game" : opponentExit ? "Game closed" : game?.winner === "draw" ? "It's a tie" : game?.winner === userId ? "You won!" : "Match over"}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "rgba(255,255,255,.82)", textAlign: "center" }}>
            {opponentExit === "opponent-left" ? "Your opponent left before all pairs were matched." : opponentExit ? "Your opponent returned to the chat." : winnerText}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 1, pb: 2.5, px: 3 }}>
          {!opponentExit && <Button onClick={playAgain} variant="contained" sx={{ background: "linear-gradient(90deg,#22c55e,#3b82f6)", fontWeight: 700 }}>Play again</Button>}
          <Button onClick={backToChat} variant={opponentExit ? "contained" : "outlined"} sx={{ color: "white", borderColor: "rgba(255,255,255,.4)" }}>Back to chat</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}

export default MemoryGamePage
