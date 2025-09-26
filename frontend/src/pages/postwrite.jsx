import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import {createPost} from '../api'; 
import Button from "../components/button";
import TextInput from "../components/textinput";

const Wrapper=styled.div`
    padding:16px;
    width:100vw;
    min-height:100vh;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
`;

const Container=styled.div`
    width:calc(100%-32px)
    max-width:100vw;
    
    :not(:last-child) {
    margin-bottom:16px;
    }
`;

function PostWrite() {
    const navigate = useNavigate();
    const [post, setNewPost] = useState(null);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    
    const writePost = async () => {
        const newPostData = {
            title: title,
            content: content,
            author: "익명",

        };
        const newdata = await createPost(newPostData); 

        setNewPost(newdata);
        console.log(newdata);

        const newPostId=newdata._id;
        navigate(`/posts/${newPostId}`);
            
        }
    

    return (
        <Wrapper>
            <Container>
                <input 
                    type="text" 
                    placeholder="제목" 
                    height={28}
                    value={title}
                    onChange={(event)=>{
                        setTitle(event.target.value);
                    }}
                />
                    
                <br />
                <TextInput
                    placeholder='제목' 
                    height={480}
                    value={content}
                    onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                        setContent(event.target.value);
                    }}
                />

                <Button
                    title="글 작성하기"
                    onClick={writePost}
                />
            </Container>
        </Wrapper>
    );
}

export default PostWrite;