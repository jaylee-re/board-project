import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {getPosts} from '../api.js';
import styled from "styled-components";
import PostList from "../components/postlist.jsx"
import Button from '../components/button.jsx';

const Wrapper=styled.div`
    padding:16px;
    width:100vw;
    height: 100vh;
    display:flex;
    flex-direction:column;

    justify-content:center;
    align-items:center;
    border: 1px solid black;
`;

const Container=styled.div`
    width:calc(100%-32px)
    max-width:100px;
    justify-align: center;
    :not(:last-child) {
    margin-bottom:20px;
    }
    
`;
// const Wrapper = styled.div`
//     padding:16px;
//     width:720px;
//     display:flex;
//     flex-direction:column;
//     align-items:center;
//     justify-content:center;
//     background-color:white;
// `;

// const Container = styled.div`
//     width:calc(100% - 32px);
//     max-width:100vh;
    
//     :not(:last-child){
//     margin-bottom:16px;
//     }
// `;


function PostMain() {
    const navigate=useNavigate()
    const [posts, setPosts] = useState(null);

    // 모든 posts 불러오기 get 
    const fetchPosts = async () => {
        const data = await getPosts(); 
        setPosts(data); 
    }

    useEffect(() => {
    fetchPosts();
    }, []);

    return (
        
        <Wrapper id='8'>
            <h2>Home</h2>
            <Container id='9'>
                <PostList
                    posts={posts} 
                     
                    onClickItem={(post)=>{
                        navigate(`/posts/${post._id}`);
                    }}
                />
                <br />
                <Button
                    title="추가"
                    
                    onClick={()=>{
                        navigate("/posts/write");
                    }}
                />
            </Container>
            
        </Wrapper>
    );
}

export default PostMain;