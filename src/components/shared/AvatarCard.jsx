import { Avatar, AvatarGroup } from "@mui/material"
import React from "react"
import { transformImage } from "../../lib/features"

const AvatarCard = ({ avatar = [], max = 3 }) => {
  const images = (Array.isArray(avatar) ? avatar : [avatar]).filter(Boolean)
  if (images.length <= 1) {
    return (
      <Avatar
        src={transformImage(images[0])}
        alt="Chat avatar"
        sx={{ width: 48, height: 48, bgcolor: "#19585b", color: "#c6fff0", border: "1px solid rgba(255,255,255,.16)" }}
      />
    )
  }

  return (
    <AvatarGroup max={max} sx={{ "& .MuiAvatar-root": { width: 31, height: 31, fontSize: 12, border: "2px solid #10232f" } }}>
      {images.map((image, index) => (
        <Avatar key={`${image}-${index}`} src={transformImage(image)} alt={`Group member ${index + 1}`} sx={{ bgcolor: "#19585b" }} />
      ))}
    </AvatarGroup>
  )
}

export default AvatarCard
