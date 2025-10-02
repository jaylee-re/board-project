import React from "react";
import styled from "styled-components";

const StyledTextarea=styled.textarea`

    font-size:16px;
    line-height:50px;
`;

function TextInput(props) {
    const { value, onChange, style, placeholder} =props;
    
    return <StyledTextarea  value={value} onChange={onChange} style={style} placeholder={placeholder}/>;
}

export default TextInput;