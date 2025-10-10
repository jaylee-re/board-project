import { useNavigate } from "react-router-dom";
import Logo from "../assets/whalelogo.png";
import Button from "./button";



const Header=() => {
    const navigate=useNavigate();
    return (
        <header style={{
            height:'8vh',
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor:"whitesmoke",
            borderBlockEndColor:"black"}}>

            <div
            style={{display:'flex', alignItems:'center'}}>
                <img 
                src={Logo} 
                alt="Logo" 
                style={{ height: "80px", cursor: "pointer", margin:"10px 10px"}}
                onClick={()=> {navigate('/')}}/>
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