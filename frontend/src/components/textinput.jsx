import React from "react";
import styled from "styled-components";

const StyledTextarea=styled.textarea`
    width:200px;
    padding:16px;
    font-size:16px;
    line-height:50px;
    {...restProps}
`;//위의 세가지 속성 외 나머지도 허용(유연)

function TextInput(props) {
    const { value, onChange} =props;

    return <StyledTextarea  value={value} onChange={onChange} />;
}

export default TextInput;