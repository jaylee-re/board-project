import { useNavigate } from "react-router-dom";
import Button from "../components/button";
import "../styles/layout.css";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

function Login()  {
    const navigate = useNavigate();
    return (
        <div className="box">
            <div className="wrapper">
                {/* 가운데정렬 */}
                <div className="container" style={{display:'flex',justifyContent:'center',alignItems:'center'}}> 
                    <Button 
                    
                    title="Login" 
                    onClick={()=> {navigate('/')}}
                     />
                    {/* <GoogleLogin
                        onSuccess={async (credentialResponse) => {
                        const id_token = credentialResponse.credential;
                        await axios.post("http://localhost:5000/google-login", { id_token });
                    }}
                    onError={() => console.log("Login Failed")}
                    /> */}
                </div>
            </div>
        </div>
        
    );
}

export default Login;