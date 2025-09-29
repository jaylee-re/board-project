import React, {useState, useEffect} from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import {updatePost, getPostById} from '../api'; 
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
    width:calc(100%-32px)
        
    :not(:last-child) {
    margin-bottom:16px;
    }
    
`;


function PostEdit () {


    const navigate = useNavigate();
    const {postId} = useParams();
    const [editedpost, setEditedPost] = useState(null);

    const [editedtitle, setEditedTitle] = useState('');
    const [editedcontent, setEditedContent] = useState('');

    useEffect(()=>{
        const handleShow = async () => {
            const data = await getPostById(postId);
            setEditedTitle(data.title);
            setEditedContent(data.content);
            };
        handleShow();
        }, [postId, navigate]); //[]변경될 때마다 실행
    const editPost = async () => {
        const editedPostData = {
            title: editedtitle,
            content: editedcontent,
            author: "익명",

        };
        const updatedata = await updatePost(postId, editedPostData); 

        setEditedPost(updatedata);

        const updatePostId=updatedata._id;
        navigate(`/posts/${updatePostId}`);
            
        }
    

    return (
        <Wrapper>
            <Button
                    title="Home"
                    onClick={()=> {
                        navigate("/");
                    }}
                />
                <br />
            <Container>
                
                <input 
                    type="text" 
                    style={{height:30, width:'400px'}}
                    value={editedtitle}
                    onChange={(event)=>{
                        setEditedTitle(event.target.value);
                    }}
                />
                    
                <br />
                <TextInput
                    style={{height:'480px', width:'400px'}}
                    value={editedcontent}
                    onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                        setEditedContent(event.target.value);
                    }}
                />
                
            </Container>
            <br />
                <Button
                    title="수정하기"
                    onClick={editPost}
                />
        </Wrapper>
    );
}

export default PostEdit;