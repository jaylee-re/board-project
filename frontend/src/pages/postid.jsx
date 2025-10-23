import React from "react";
import {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById,  deletePost} from '../api'; 
import Button from '../components/button';
import Posthead from '../components/posthead';
import "../styles/layout.css";

function PostId() {
    const navigate=useNavigate();
    const params = useParams(); //url에서 parameter가져오기
    const postId = params.postId;

    const [post, setPost] = useState(null); //상태 업데이트, [변수, 함수이름]

    const handleShow = async () => { //비동기함수
        const data = await getPostById(postId);
        setPost(data);
    }

    const handleUpdate = async () => {
        navigate(`/posts/${postId}/edit`);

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
        return <div>loading..</div>;
    }

    return(
        <div className="box">
                    
            <div className="wrapper" id='post wrapper'>
                <Posthead  targetUrl={'/'} title='1:1 문의내용' ></Posthead>
                

                <br />
                <div className='container' id='post container'>
                    <div>
                        <div style={{margin:'10px 0px'}}>{post.title}</div>
                        
                        <hr />
                        
                        <div style={{margin:'10px 0px'}}>{post.content}</div>
                    </div>
                </div>
                <br />
                <div style={{display:'flex', flexDirection:'row',justifyContent:'center'}}>
                    <Button title = "수정" onClick={handleUpdate} />
                    
                    <Button title = "삭제" onClick={handleDelete} />
                </div>
             
            </div>
        </div>
        
    )
}

export default PostId;