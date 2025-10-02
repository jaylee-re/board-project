import { useNavigate } from "react-router-dom";
import Logo from "../assets/react.svg";
import Button from "./button";



const Header=() => {
    const navigate=useNavigate();
    return (
        <header style={{
            height:'8vh',
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor:"whitesmoke"}}>

            <div
            style={{display:'flex'}}>
                <img 
                src={Logo} 
                alt="Logo" 
                style={{ height: "70px", cursor: "pointer" }}
                onClick={()=> {navigate('/');}}/>

                <div> 계정 </div>

            </div>
            
            <Button 
            title = "Logout"
            
            onClick={()=> {navigate("/login");}}/>
        </header>
    );
};


export default Header;