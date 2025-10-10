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
    <div style={{fontSize:'16px'}}>fax : 055-213-0000  | e-mail : codehows@codehows.com  |  © {currentYear} Codehows. All rights reserved.</div>
   
</footer>
    );
}

export default Footer;