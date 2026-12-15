import { useInputValidation } from "6pp";
import { Search as SearchIcon } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogTitle,
  InputAdornment,
  List,
  Stack,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAsyncMutation } from "../../hooks/hook";
import {
  useLazySearchUserQuery,
  useSendFriendRequestMutation,
} from "../../redux/api/api";
import { setIsSearch } from "../../redux/reducers/misc";
import UserItem from "../shared/UserItem";

const Search = () => {
  const { isSearch } = useSelector((state) => state.misc);

  const [searchUser] = useLazySearchUserQuery();

  const [sendFriendRequest, isLoadingSendFriendRequest] = useAsyncMutation(
    useSendFriendRequestMutation
  );

  const dispatch = useDispatch();

  const search = useInputValidation("");

  const [users, setUsers] = useState([]);
  const latestSearch = useRef("");

  const addFriendHandler = async (id) => {
    await sendFriendRequest("Sending friend request...", { userId: id });
  };

  const searchCloseHandler = () => dispatch(setIsSearch(false));

  useEffect(() => {
    const query = search.value.trim();
    latestSearch.current = query;
    if (!query) {
      setUsers([]);
      return undefined;
    }

    const timeOutId = setTimeout(() => {
      searchUser(query)
        .unwrap()
        .then((data) => {
          if (latestSearch.current === query) setUsers(data.users || []);
        })
        .catch((e) => console.log(e));
    }, 350);

    return () => {
      clearTimeout(timeOutId);
    };
  }, [search.value, searchUser]);

  return (
    <Dialog open={isSearch} onClose={searchCloseHandler}
   // onClick={searchCloseHandler}
    fullScreen 
      PaperProps={{
        style: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(10px)',

        },
      }}>
        <Box 
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          padding: '2rem',
          
        }}
        
      >
      <Stack
          sx={{
            padding: "2rem",
            width: "25rem",
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          }}
        > 
        <DialogTitle>
        <Typography 
              variant="h4" 
              align="center" 
              sx={{
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #22c55e, #3b82f6)',
                backgroundClip: 'text',
                textFillColor: 'transparent',
                marginBottom: '1rem',
              }}
            >
              Find People
            </Typography>
            </DialogTitle>
        <TextField
          value={search.value}
          onChange={search.changeHandler}
          variant="outlined"
          size="small"
          placeholder="Search users..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#22c55e' }} />
              </InputAdornment>
            ),
            sx: {
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '8px',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.2)',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.3)',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#22c55e',
              },
              color: 'white',
            },
          }}
        />

        <List 
        sx={{ mt: 2, maxHeight: '400px', overflowY: 'auto',color:'white' }}>
          {!search.value.trim() && (
            <Typography sx={{ px: 2, py: 3, color: "rgba(255,255,255,.7)", textAlign: "center" }}>
              Search for someone by name to see matching users.
            </Typography>
          )}
          {search.value.trim() && users.length === 0 && (
            <Typography sx={{ px: 2, py: 3, color: "rgba(255,255,255,.7)", textAlign: "center" }}>
              No matching users found.
            </Typography>
          )}
          {users.map((i) => (
            <UserItem
              user={i}
              key={i._id}
              handler={addFriendHandler}
              handlerIsLoading={isLoadingSendFriendRequest}
            />
          ))}
        </List>
        <Stack direction={"row"} justifyContent={"space-evenly"}>
          <Button
            variant="contained"
            color= "error"
             size="large"
             sx={{
               background: 'linear-gradient(45deg, #22c55e, #3b82f6)',
               margin:'2rem'
             }}
            onClick={searchCloseHandler}
          >
            Cancel
          </Button>
          </Stack>
      </Stack>
      </Box>
    </Dialog>
  );
};

export default Search;
