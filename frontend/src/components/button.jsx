import React from "react";
import styled from "styled-components";

const StyledButton=styled.button`
padding:8px 16px;
margin-right: 10px;
font-size:16px;
font-weight: bold;
background-color: #00b4d8;
border-width:2px;
border : 1px solid white;
color : white;
cursor:pointer;
`;

function Button(props) {
    const{title, onClick, color} = props;

    return (
        <StyledButton onClick={onClick}>
            {title||"button"}
        </StyledButton>
    );
}

export default Button;