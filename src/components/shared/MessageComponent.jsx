
import React, { memo,  useState } from "react";
import { Avatar, Box, IconButton, Menu, MenuItem, Paper, Stack, Typography, Tooltip } from "@mui/material";
import { DeleteOutline as DeleteIcon, Done as SentIcon, DoneAll as ReadIcon, Reply as ReplyIcon } from "@mui/icons-material";
import { grayColor, lightBlue } from "../../constants/color";
import {  fileFormat } from "../../lib/features";
import RenderAttachment from "./RenderAttachement.jsx";
import { motion } from "framer-motion";
import moment from "moment";

const MessageComponent = ({ message, user, onReply, onDelete }) => {
  const { sender, content, createdAt, replyTo, replyToMessage, attachments = [] } = message;
  const self = sender._id === user._id;
  const [contextMenu, setContextMenu] = useState(null)

  const handleReply = () => {
    if (onReply) onReply(message);
  };

  const timeAgo = moment(createdAt).fromNow();
  const hasBeenRead = self && Array.isArray(message.readBy) && message.readBy.some((readerId) => String(readerId?._id || readerId) !== String(sender._id));

  const handleMessageContextMenu = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setContextMenu({ mouseX: event.clientX + 2, mouseY: event.clientY - 6 })
  }

  const closeContextMenu = () => setContextMenu(null)
  const deleteMessage = () => {
    document.activeElement?.blur?.()
    closeContextMenu()
    window.setTimeout(() => onDelete?.(message), 0)
  }

  const isMyMessage = message.sender._id === user._id

  return (
    <motion.div
      initial={{ opacity: 0, x: "-100%" }}
      whileInView={{ opacity: 1, x: 0 }}
      style={{
        width: "100%",
        display: "flex",
        justifyContent: self ? "flex-end" : "flex-start",
      }}
    >
      <Stack
        direction={"row"}
        sx={{
          maxWidth: "70%",
        }}
      >
        {!self && (
          <Avatar
            sx={{
              width: "32px",
              height: "32px",
              mr: "10px",
              mt: "10px",
            }}
          >
            {sender.name[0]}
          </Avatar>
        )}
        <Paper
          onContextMenu={handleMessageContextMenu}
          sx={{
            p: 1.5,
            backgroundColor: self ? lightBlue : "white",
            borderRadius: "10px",
            borderTopRightRadius: self ? "0" : "10px",
            borderTopLeftRadius: !self ? "0" : "10px",
            mb: 1,
            position: "relative",
          }}
          elevation={1}
        >
          {!self && (
            <Typography variant="body2" color="primary" fontWeight={"600"}>
              {sender.name}
            </Typography>
          )}

          {/* Reply reference */}
          {replyTo && replyToMessage && (
            <Box
              sx={{
                p: 1,
                borderLeft: "4px solid",
                borderColor: self ? "rgba(255,255,255,0.5)" : "rgba(25,118,210,0.5)",
                backgroundColor: self ? "rgba(255,255,255,0.2)" : "rgba(25,118,210,0.1)",
                borderRadius: "4px",
                mb: 1,
                maxHeight: "80px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <Typography variant="caption" color={self ? "white" : "primary"} fontWeight="600">
                {replyToMessage.sender.name === user.name ? "You" : replyToMessage.sender.name}
              </Typography>
              <Typography
                variant="body2"
                color={self ? "rgba(255,255,255,0.8)" : "text.secondary"}
                sx={{
                  wordBreak: "break-word",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                }}
              >
                {replyToMessage.content}
              </Typography>
            </Box>
          )}

          {content && (
            <Typography
              variant="body1"
              color={self ? "white" : "black"}
              sx={{
                wordBreak: "break-word",
              }}
            >
              {content}
            </Typography>
          )}

          {/* Attachments */}
          {attachments.length > 0 &&
            attachments.map((attachment, index) => {
              const url = attachment.url;
              const file = fileFormat(url);

              return (
                <Box key={index} sx={{ mt: 1 }}>
                  <a
                    href={url}
                    target="_blank"
                    download
                    style={{
                      color: "black",
                    }}
                  >
                    {RenderAttachment(file, url)}
                  </a>
                </Box>
              );
            })}

          <Stack direction="row" spacing={0.45} alignItems="center" justifyContent="flex-end" sx={{ mt: 0.5 }}>
            <Typography variant="caption" color={self ? "rgba(255,255,255,0.8)" : lightBlue}>
              {timeAgo}
            </Typography>
            {self && (
              <Tooltip title={hasBeenRead ? "Read" : "Sent"}>
                <Box component="span" role="img" aria-label={hasBeenRead ? "Read" : "Sent"} sx={{ display: "inline-flex", color: hasBeenRead ? "#93c5fd" : "rgba(255,255,255,.72)" }}>
                  {hasBeenRead ? <ReadIcon sx={{ fontSize: 16 }} /> : <SentIcon sx={{ fontSize: 16 }} />}
                </Box>
              </Tooltip>
            )}
          </Stack>

          {/* Reply button */}
          <Tooltip title="Reply">
            <IconButton
              size="small"
              onClick={handleReply}
              sx={{
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
                [self ? "left" : "right"]: "-30px",
                color: "rgba(0,0,0,0.5)",
                backgroundColor: "rgba(255,255,255,0.7)",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
                width: "24px",
                height: "24px",
                opacity: 0,
                transition: "opacity 0.2s",
                ".MuiSvgIcon-root": {
                  fontSize: "14px",
                },
                "&.visible": {
                  opacity: 1,
                },
                
              }}
              className="reply-button"
            >
              <ReplyIcon />
            </IconButton>
          </Tooltip>
        </Paper>
      </Stack>
      <Menu
        open={Boolean(contextMenu)}
        onClose={closeContextMenu}
        anchorReference="anchorPosition"
        anchorPosition={contextMenu ? { top: contextMenu.mouseY, left: contextMenu.mouseX } : undefined}
      >
        <MenuItem onClick={deleteMessage}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
          Delete message
        </MenuItem>
      </Menu>
    </motion.div>
  );
};

export default memo(MessageComponent);

