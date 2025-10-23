import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/whalelogo.png";
import Button from "./button";
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';


const Header=({ showMenuIcon, onMenuClick }) => {
    const navigate=useNavigate();
    


    return (
        <header style={{
            height:'8vh',
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor:"white",
            position: 'static',
            border:'1px solid lightgrey'
            }}>

            <div
            style={{display:'flex', alignItems:'center'}}>
                {showMenuIcon ? (
          <IconButton //showMenuIcon이 true일 때만 메뉴아이콘
            edge="start"
            color="inherit"
            onClick={onMenuClick}
            sx={{mx:2}}
          >
            <MenuIcon />
          </IconButton>
        ) : (
                <img 
                src={Logo} 
                alt="Logo" 
                style={{ height: "80px", cursor: "pointer", margin:"10px 10px"}}
                onClick={()=> {navigate('/')}}/>
        )}
                <div 
                style={{
                    padding:"8px 16px",
                    marginRight: "10px", 
                    fontSize:"16px", 
                    fontWeight: "bold",
                    backgroundColor: "white",
                    borderWidth:"2px",
                    borderRadius:"5px",
                    border : "1px solid lightgrey"}}>계정</div>
            
            </div>
            

            <Button 
            title = "Logout"
            
            onClick={()=> {navigate("/login")}}/>


        </header>
    );
};


export default Header;