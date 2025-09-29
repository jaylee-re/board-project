import React from "react";
import styled from "styled-components";

const Wrapper = styled.div`

    padding: 20px 20px 20px 20px;
    display : flex;


    background-color: grey;
    cursor:pointer;
    
    color: white;
    font-size:16px;
`;


const TitleText = styled.p`
    font-size:16px;
    font-weight: bold;
    text-align: left;
   
`;

function PostListItem(props){
    const {post, onClick} = props;

    return (
        <Wrapper id='1' onClick={onClick}>
            <TitleText id='2'>{post.title}</TitleText>
        </Wrapper>
    );
}

export default PostListItem;