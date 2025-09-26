import React from "react";
import styled from "styled-components";


const Wrapper = styled.div`
    width : calc(100%-32px);
    padding : 30px;
    display : flex;
    flex-direction : row;
    align-items : stretch;
    justify-content : center;
    border : 1px solid transparent;
    border-radius: 20px;
    cursor:pointer;
    background: ivory;
    
`;

const TitleText = styled.p`
    font-size:20px;
    font-weight:500;
`;

function PostListItem(props){
    const {post, onClick} = props;

    return (
        <Wrapper onClick={onClick}>
            <TitleText>{post.title}</TitleText>
        </Wrapper>
    );
}

export default PostListItem;