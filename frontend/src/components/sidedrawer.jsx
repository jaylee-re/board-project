import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const drawerWidth = 240;

function SideDrawer({open, onClose}) {

    const location = useLocation();
    const navigate = useNavigate();
    // const [openSubMenu, setOpenSubMenu] = useState(false);
    return (
            <Drawer
                variant="persistent"
                anchor="left"
                open={open}
                onClose={onClose}
                sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box',top:'8vh' },
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>
               
                <Box sx={{ overflow: 'auto' }}>
                {/* 사이드 메뉴 아이템 */}
                <List>
                    {['We are', 'Products', 'Careers'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton>
                        <ListItemIcon>
                            {/* {index % 2 === 0 ? <InboxIcon /> : <MailIcon />} */}
                        </ListItemIcon>
                        <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                    ))}
                </List>
                <Divider />
                
                <List>
                    <ListItemButton 
                    selected={location.pathname === '/'}
                        onClick={()=>{
                                navigate('/');
                                onClose();//drawer닫기
                                }}
                    // onClick={() => setOpenSubMenu(!openSubMenu)}
                    >
                        <ListItemIcon>
                        {/* <InboxIcon /> */}
                        </ListItemIcon>
                        <ListItemText primary="Customer Service" />
                        {/* {openSubMenu ? <ExpandLess /> : <ExpandMore />} */}
                    </ListItemButton>
                    {/* <Collapse in={openSubMenu} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                        <ListItemButton sx={{ pl: 4 }}>
                            <ListItemIcon />
                                <ListItemText primary="F&Q" />
                            
                            
                        </ListItemButton>
                        <ListItemButton 
                        sx={{ pl: 4 }}
                         >
                            <ListItemIcon />
                            <ListItemText primary="1:1 QnA" />
                            
                        </ListItemButton>
                        </List>
                    </Collapse> */}
                    </List>
                
                </Box>
            </Drawer>

    );
}

export default SideDrawer;