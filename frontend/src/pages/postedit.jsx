import React, {useState, useEffect} from "react";
import { useNavigate, useParams } from "react-router-dom";
import {updatePost, getPostById} from '../api'; 
import Button from "../components/button";
import "../styles/layout.css";
import Posthead from "../components/posthead";

function PostEdit () {


    const navigate = useNavigate();
    const {postId} = useParams();

    const [editedtitle, setEditedTitle] = useState('');
    const [editedcontent, setEditedContent] = useState('');

    //postid 게시물 가져오기
    useEffect(()=>{
        const handleShow = async () => {
            const data = await getPostById(postId);
            
            setEditedTitle(data.title);
            setEditedContent(data.content);
            };

        handleShow();
        }, [postId]); //[]변경될 때마다 실행
            
    //게시물 수정하기
    const editPost = async () => {
        const editedPostData = {
            title: editedtitle,
            content: editedcontent,
            author: "익명",

        };
        const updatedata = await updatePost(postId, editedPostData); 

        navigate(`/posts/${updatedata._id}`);
            
        }
    

    return (
        <div className="box">
            <div className="wrapper" id='edit wrapper'>
                <Posthead  targetUrl={`/posts/${postId}`} title='1:1 문의하기' ></Posthead>
            
                
                <br />  
                <div className="container" id='edit container'>
                    
                    <div>
                        <input 
                        type="text" 
                        style={{height:'8%', width:'100%', boxSizing:'border-box', border:'1px solid black',marginBottom:'1%', borderRadius:'2px', padding:'0px 10px'}}
                        value={editedtitle}
                        onChange={(event)=>{
                            setEditedTitle(event.target.value);
                        }}
                    />
                        
                    <br />
                    <textarea
                        style={{height:'90%', width:'100%', boxSizing:'border-box', border:'1px solid black',borderRadius:'2px', padding:'10px'}}
                        value={editedcontent}
                        onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                            // console.log(event);
                            // console.log(event.target);
                            // console.log(event.target.value);
                            setEditedContent(event.target.value);
                        }}
                    />
                    </div>
                </div>
                <br />
                <div> 
                    <Button
                        
                        title="수정하기"
                        onClick={editPost}
                    />
                </div>
            </div>
        </div>
                
                
            
        
        
    );
}

export default PostEdit;