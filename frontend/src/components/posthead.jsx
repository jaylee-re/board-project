import React from "react";
import { useNavigate } from 'react-router-dom';
import "../styles/layout.css";
import Back from "../assets/back logo.png";

function Posthead({targetUrl, onHandleClick, hideButton=false, imgSrc=Back, title}) {
    const navigate = useNavigate();

    const handleUrl = onHandleClick || (() => {
        if (targetUrl) {
            navigate(targetUrl);
        } else {
            navigate(-1);
        }
    })

    const IconWidth = hideButton ? '0px' : '40px'; 

    return(
        
        <div className="flex w-full">
            {/* style={{
                display:'flex',
                flexDirection:'row',
                alignItems:'center',
                
                width:'100%',
                
            
            }} > */}
            <div className='logoposition' style={{display:'flex',justifyContent:'flex-start'}}>
                {!hideButton && (
                <img 
                    src={imgSrc} 
                    alt="back" 
                    style={{ height: IconWidth, cursor: "pointer"}}
                    onClick={handleUrl}/>
                )}

            </div>
            
                
            <div className='posttitle'
            style={{display:'flex',justifyContent:'center',margin: '0 auto',fontSize:'25px',color:'#00b4d8',fontWeight:'bold'}}>{title}
            </div>

            <div className='emptylogo'
                style={{width:IconWidth}}>
            </div> 
            
        </div>
    );
}

export default Posthead;