import React from "react";
import styled from "styled-components";

const StyledButton=styled.button`
padding:8px 16px;
margin-right: 10px;
font-size:16px;
font-weight: bold;
background-color: whitesmoke;
border-width:2px;
border : 1px solid black;
cursor:pointer;
`;

function Button(props) {
    const{title, onClick} = props;

    return (
        <StyledButton onClick={onClick}>
            {title||"button"}
        </StyledButton>
    );
}

export default Button;