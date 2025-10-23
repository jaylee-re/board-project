import React from "react";

const Footer=()=>{
    const currentYear = new Date().getFullYear();
    return (
        
<footer 
style={{
    height:'8vh', 
    backgroundColor:'whitesmoke',
    padding:'20px',
    display:'flex', 
    alignItems:'center', 
    justifyContent:'center', 
    fontSize:'12px' }}>
    <div style={{fontSize:'16px'}}>fax : 02-1234-5678  | e-mail : board@projects.com  |  © {currentYear} J Projects. All rights reserved.</div>
</footer>
    );
}

export default Footer;