import {
  AppBar,
  Backdrop,
  Badge,
  Box,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import { Settings as SettingsIcon } from '@mui/icons-material';
import React, { Suspense, lazy, useState } from "react";
import {
  Add as AddIcon,
  Menu as MenuIcon,
  Search as SearchIcon,
  Group as GroupIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { server } from "../../constants/config";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { userNotExists } from "../../redux/reducers/auth";
import {
  setIsMobile,
  setIsNewGroup,
  setIsNotification,
  setIsSearch,
} from "../../redux/reducers/misc";
import { resetNotificationCount } from "../../redux/reducers/chat";
import { champagneLight, ivory, oliveDark, oliveDeep, oliveSurface } from "../../constants/color";

const SearchDialog = lazy(() => import("../specific/Search"));
const NotifcationDialog = lazy(() => import("../specific/Notifications"));
const NewGroupDialog = lazy(() => import("../specific/NewGroup"));

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isSearch, isNotification, isNewGroup } = useSelector(
    (state) => state.misc
  );
  const { notificationCount } = useSelector((state) => state.chat);

  const handleMobile = () => dispatch(setIsMobile(true));

  const openSearch = () => dispatch(setIsSearch(true));

  const openNewGroup = () => {
    dispatch(setIsNewGroup(true));
  };

  const openNotification = () => {
    dispatch(setIsNotification(true));
    dispatch(resetNotificationCount());
  };

  const navigateToGroup = () => navigate("/groups");

  const navigateToSetting = () => navigate("/settings");

  const logoutHandler = async () => {
    try {
      const { data } = await axios.get(`${server}/api/v1/user/logout`, {
        withCredentials: true,
      });
      dispatch(userNotExists());
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <Box sx={{ flexGrow: 1, height: "4rem", position: "relative", zIndex: 20 }}>
        <AppBar
          position="static"
          sx={{
            height: "100%",
            color: ivory,
            background: `linear-gradient(105deg,${oliveDark} 0%,${oliveDeep} 58%,${oliveSurface} 100%)`,
            borderBottom: "1px solid rgba(135,206,235,.2)",
            boxShadow: "0 8px 30px rgba(5,12,22,.28)",
            isolation: "isolate",
            "&:before": {
              content: '""',
              position: "absolute",
              inset: "auto 0 0",
              height: "1px",
              background: `linear-gradient(90deg,transparent,${champagneLight},rgba(38,148,171,.5),transparent)`,
              opacity: .75,
              zIndex: -1,
            },
          }}
        >
          <Toolbar sx={{ minHeight: "64px !important", height: "100%", px: { xs: 1, sm: 2.5, md: 3 }, gap: 1.2 }}>
            <IconButton
              aria-label="VaiBChat home"
              onClick={() => navigate("/")}
              sx={{ p: 0.5, mr: { xs: 0.3, sm: 1 }, borderRadius: 2.5, color: ivory, "&:hover": { bgcolor: "transparent" } }}
            >
              <Typography component="span" sx={{ fontSize: { xs: 19, sm: 22 }, fontWeight: 900, letterSpacing: "-.055em", color: ivory, lineHeight: 1, fontFamily: '"Trebuchet MS", "Segoe UI", sans-serif' }}>
                Vai<Typography component="span" sx={{ font: "inherit", color: champagneLight }}>B</Typography>Chat
              </Typography>
            </IconButton>

            <Box
              sx={{
                display: { xs: "block", sm: "none" },
              }}
            >
              <IconButton aria-label="Open conversations" color="inherit" onClick={handleMobile} sx={headerIconSx}>
                <MenuIcon />
              </IconButton>
            </Box>
            <Box
              sx={{
                flexGrow: 1,
              }}
            />
            <Stack direction="row" alignItems="center" spacing={{ xs: 0, sm: .35 }}>
              <IconBtn
                title={"Search"}
                icon={<SearchIcon />}
                onClick={openSearch}
              />

              <IconBtn
                title={"New Group"}
                icon={<AddIcon />}
                onClick={openNewGroup}
              />

              <IconBtn
                title={"Manage Groups"}
                icon={<GroupIcon />}
                onClick={navigateToGroup}
                hideOnMobile
              />

              <IconBtn
                title={"Notifications"}
                icon={<NotificationsIcon />}
                onClick={openNotification}
                value={notificationCount}
              />

              <IconBtn
                title={"Setting"}
                icon={<SettingsIcon />}
                onClick={navigateToSetting}
              />
              <Box sx={{ width: "1px", height: 27, mx: { xs: .25, sm: .8 }, bgcolor: "rgba(255,255,255,.14)" }} />
              <IconBtn
                title={"Logout"}
                icon={<LogoutIcon />}
                onClick={logoutHandler}
              />
            </Stack>
          </Toolbar>
        </AppBar>
      </Box>

      {isSearch && (
        <Suspense fallback={<Backdrop open />}>
          <SearchDialog />
        </Suspense>
      )}

      {isNotification && (
        <Suspense fallback={<Backdrop open />}>
          <NotifcationDialog />
        </Suspense>
      )}

      {isNewGroup && (
        <Suspense fallback={<Backdrop open />}>
          <NewGroupDialog />
        </Suspense>
      )}
    </>
  );
};

const headerIconSx = {
  mx: { xs: .1, sm: .25 },
  width: { xs: 39, sm: 42 },
  height: { xs: 39, sm: 42 },
  borderRadius: 2.5,
  color: "rgba(248,250,252,.88)",
  transition: "background .18s ease, color .18s ease, transform .18s ease",
  "&:hover": { bgcolor: "rgba(135,206,235,.15)", color: champagneLight, transform: "translateY(-1px)" },
};

const IconBtn = ({ title, icon, onClick, value, hideOnMobile = false }) => {
  return (
    <Tooltip title={title}>
      <IconButton aria-label={title} color="inherit" size="large" onClick={onClick} sx={{ ...headerIconSx, ...(hideOnMobile ? { display: { xs: "none", sm: "inline-flex" } } : {}) }}>
        {value ? (
          <Badge badgeContent={value} color="error">
            {icon}
          </Badge>
        ) : (
          icon
        )}
      </IconButton>
    </Tooltip>
  );
};

export default Header;
