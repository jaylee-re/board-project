import React from "react";
import styled from "styled-components";

const Wrapper = styled.div`

    padding: 10px;
    display : flex;


    background-color: white;
    cursor:pointer;
    
    color: black;
    font-size:16px;
`;




const TT =styled.td`
   
    border:1px solid black;
    
`;

function PostListItem(props){
    const {post, onClick} = props;

    return (
        <Wrapper id='1' onClick={onClick}>
            <li>
                {post.title}  
            </li>
            
            
        </Wrapper>
    );
}

export default PostListItem;