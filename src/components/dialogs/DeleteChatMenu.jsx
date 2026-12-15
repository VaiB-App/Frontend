import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { DeleteOutline, ExitToApp, PersonRemove } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { setIsDeleteMenu } from "../../redux/reducers/misc";
import { useAsyncMutation } from "../../hooks/hook";
import { useDeleteChatMutation, useLeaveGroupMutation, useUnfriendUserMutation } from "../../redux/api/api";
import { champagneLight, ivory, oliveDark, oliveSurface } from "../../constants/color";

const DeleteChatMenu = ({ dispatch, deleteMenuAnchor }) => {
  const navigate = useNavigate();
  const [confirmUnfriend, setConfirmUnfriend] = useState(false);
  const { isDeleteMenu, selectedDeleteChat } = useSelector((state) => state.misc);
  const [deleteChat, , deleteChatData] = useAsyncMutation(useDeleteChatMutation);
  const [leaveGroup, , leaveGroupData] = useAsyncMutation(useLeaveGroupMutation);
  const [unfriendUser, , unfriendData] = useAsyncMutation(useUnfriendUserMutation);
  const isGroup = selectedDeleteChat?.groupChat;

  const closeHandler = () => {
    dispatch(setIsDeleteMenu(false));
    deleteMenuAnchor.current = null;
  };

  const deleteChatHandler = () => {
    closeHandler();
    deleteChat("Deleting chat history...", selectedDeleteChat.chatId);
  };

  const leaveGroupHandler = () => {
    closeHandler();
    leaveGroup("Leaving group...", selectedDeleteChat.chatId);
  };

  const unfriendHandler = () => {
    closeHandler();
    setConfirmUnfriend(true);
  };

  const confirmUnfriendHandler = () => {
    setConfirmUnfriend(false);
    unfriendUser("Unfriending user and removing chat history...", selectedDeleteChat.chatId);
  };

  useEffect(() => {
    if (deleteChatData || leaveGroupData || unfriendData) navigate("/");
  }, [deleteChatData, leaveGroupData, unfriendData, navigate]);

  const menuItemSx = {
    minWidth: 230,
    color: ivory,
    py: 1.1,
    "& .MuiListItemIcon-root": { minWidth: 38, color: champagneLight },
    "&:hover": { bgcolor: "rgba(38,148,171,.18)" },
  };

  return (
    <>
      <Menu
        open={isDeleteMenu}
        onClose={closeHandler}
        anchorEl={deleteMenuAnchor.current}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "center", horizontal: "center" }}
        PaperProps={{ sx: { p: 0.5, color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, border: "1px solid rgba(38,148,171,.28)", borderRadius: 2.5, boxShadow: "0 16px 42px rgba(12,20,38,.4)" } }}
      >
        {isGroup ? (
          <MenuItem onClick={leaveGroupHandler} sx={menuItemSx}>
            <ListItemIcon><ExitToApp /></ListItemIcon>
            <ListItemText>Leave Group</ListItemText>
          </MenuItem>
        ) : (
          <>
            <MenuItem onClick={deleteChatHandler} sx={menuItemSx}>
              <ListItemIcon><DeleteOutline /></ListItemIcon>
              <ListItemText>Delete Chat History</ListItemText>
            </MenuItem>
            <MenuItem onClick={unfriendHandler} sx={{ ...menuItemSx, color: "#ffc6c6", "& .MuiListItemIcon-root": { minWidth: 38, color: "#ff9b9b" } }}>
              <ListItemIcon><PersonRemove /></ListItemIcon>
              <ListItemText>Unfriend</ListItemText>
            </MenuItem>
          </>
        )}
      </Menu>
      <Dialog open={confirmUnfriend} onClose={() => setConfirmUnfriend(false)} PaperProps={{ sx: { color: ivory, background: `linear-gradient(155deg,${oliveSurface},${oliveDark})`, border: "1px solid rgba(38,148,171,.28)", borderRadius: 3 } }}>
        <DialogTitle sx={{ color: ivory, fontWeight: 800 }}>Unfriend this user?</DialogTitle>
        <DialogContent sx={{ color: "rgba(255,255,255,.76)" }}>
          This removes the friendship and deletes the personal chat history for both of you.
        </DialogContent>
        <DialogActions sx={{ px: 2.5, pb: 2 }}>
          <Button onClick={() => setConfirmUnfriend(false)} sx={{ color: champagneLight }}>Cancel</Button>
          <Button onClick={confirmUnfriendHandler} variant="contained" sx={{ bgcolor: "#b94b58", "&:hover": { bgcolor: "#a63d4a" } }}>Unfriend</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DeleteChatMenu;
