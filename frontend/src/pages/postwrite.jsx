import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import {createPost} from '../api'; 
import Button from "../components/button";
import TextInput from "../components/textinput";

const Wrapper=styled.div`
    padding:16px;
    width:100vw;
    min-height:100px;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
`;

const Container=styled.div`
    width:calc(100%-32px);

    min-width:20vw;
    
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
        <Wrapper id='6'>
            <Button
                    title="Home"
                    onClick={()=> {
                        navigate("/");
                    }}
                />
                <br />
            <Container id='7'>
                <input 
                    type="text" 
                    placeholder="제목" 
                    style={{height:30, width:'400px'}}
                    value={title}
                    onChange={(event)=>{
                        setTitle(event.target.value);
                    }}
                />
                    
                <br />
                <TextInput

                    style={{height:'480px', width:'400px'}}
                    value={content}
                    onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                        setContent(event.target.value);
                    }}
                />
            </Container>
            <br />
            <Button
                title="글 작성하기"
                onClick={writePost}
            />
        </Wrapper>
    );
}

export default PostWrite;