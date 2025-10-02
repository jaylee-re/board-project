import React from "react";
import styled from "styled-components";
import PostListItem from "./postlistitem";
import "../styles/layout.css";
// const Wrapper = styled.div`
//     display : flex;
    
//     flex-direction:column;
//     align-items: center;
//     justify-content: flex-start;
//     height: 50vh;
//     width: 50%;
// `;

function PostList(props){ //post를 postlistitem에 props형태로 전달
    const {posts=[], onClickItem}=props;

    return (
        <div id='list'>
            
            <div id="list content">
                {(posts||[]).map((post)=> {
                return (
                                       
                    <PostListItem 
                        key={post.id}
                        post={post}
                        onClick={()=>{
                            onClickItem(post);
                        }}
                    />
                );
            })}
            </div>
            
        </div>
    );
}

export default PostList;