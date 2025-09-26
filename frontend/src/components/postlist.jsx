import React from "react";
import styled from "styled-components";
import PostListItem from "./postlistitem";

const Wrapper = styled.div`
    display : flex;
    flex-direction:column;
    align-items: stretch;
    justify-content: center;
    padding: 8px 16px;
    :not(:last-child){
    margin-bottom:16px;
    }
`;

function PostList(props){ //post를 postlistitem에 props형태로 전달
    const {posts=[], onClickItem}=props;

    return (
        <Wrapper>
            {(posts||[]).map((post, index)=> {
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
        </Wrapper>
    );
}

export default PostList;