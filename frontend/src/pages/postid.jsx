import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import styled from "styled-components";
import { getPostById, updatePost, deletePost} from '../api'; 
import Button from '../components/button';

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
function PostId() {
    const navigate=useNavigate();
    const params = useParams(); 
    const postId = params.postId;

    const [post, setPost] = useState(null);

    const handleShow = async () => {
        const data = await getPostById(postId);
        setPost(data);
    }

    const handleUpdate = async () => {
        navigate(`/post/${postId}/edit`);

    }

    const handleDelete = async () => {
        await deletePost(postId);

        alert("게시글이 삭제되었습니다.");
        navigate("/");

    } 

    useEffect(() => {
        handleShow();
        }, []);

    if (post === null) {
        return <div></div>;
    }

    return(
        <Wrapper>
            <Button
                    title="Home"
                    onClick={()=> {
                        navigate("/");
                    }}
                />
            <Container>
                <div>
                    <p>{post.title}</p>
                    <hr />
                    <p>{post.content}</p>
                </div>
                <div>
                    <Button title = "수정" onClick={handleUpdate}></Button> 
                    
                    <Button title = "삭제" onClick={handleDelete}></Button>
                </div>
                
        
            </Container>
            
             
        </Wrapper>
    )
}

export default PostId;