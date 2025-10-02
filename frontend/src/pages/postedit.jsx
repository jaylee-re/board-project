import React, {useState, useEffect} from "react";
import { useNavigate, useParams } from "react-router-dom";
import {updatePost, getPostById} from '../api'; 
import Button from "../components/button";
import "../styles/layout.css";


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
        <div className="box">
            <div className="wrapper" id='edit wrapper'>
                <div className="head" 
                    style={{
                        display:'flex',
                        alignItems:'center',
                        width:'500px',
                        padding:'0px 20px'
                    
                    }} >
                    <div >
                        <Button
                            title="Back"
                            style={{flex:1}}
                            onClick={()=> {
                                navigate(`/posts/${postId}`);
                            }}
                        />
                    </div>
                    <div style={{flex:1}}></div>
                        
                    <div style={{flex:3}}>1:1문의하기</div>
                </div>
                
                <br />  
                <div className="container" id='edit container'>
                    
                    <input 
                        type="text" 
                        style={{height:'8%', width:'100%', border:'1px solid black',marginBottom:'1%', borderRadius:'2px', padding:'5px'}}
                        value={editedtitle}
                        onChange={(event)=>{
                            setEditedTitle(event.target.value);
                        }}
                    />
                        
                    <br />
                    <textarea
                        style={{height:'90%', width:'100%', border:'1px solid black',borderRadius:'2px', padding:'5px'}}
                        value={editedcontent}
                        onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                            setEditedContent(event.target.value);
                        }}
                    />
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