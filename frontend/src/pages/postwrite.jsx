import React from "react";
import {useState} from "react";
import { useNavigate } from "react-router-dom";
import {createPost} from '../api'; 
import Button from "../components/button";
import "../styles/layout.css";
import Back from "../assets/back logo.png";
import Posthead from "../components/posthead";

function PostWrite() {
    const navigate = useNavigate();
    // const [post, setNewPost] = useState(null);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    
    const writePost = async () => {
        const newPostData = {
            title: title,
            content: content,
            author: "익명",

        };
        const newdata = await createPost(newPostData); 

        // setNewPost(newdata);
   

        const newPostId=newdata._id;
        navigate(`/posts/${newPostId}`);
            
        }
    

    return (
    <div className="box">

        <div className="wrapper" id='writewrapper'>
            <Posthead targetUrl={'/'} title='1:1 문의하기'></Posthead>
            
            
            <br />
            <div className="container" id='write_container'>
                <input 
                    type="text" 
                    style={{height:'8%', width:'100%',  boxSizing:'border-box',border:'1px solid black',marginBottom:'1%', borderRadius:'2px', padding:'0px 10px'}}
                    placeholder="제목" 
                    value={title}
                    onChange={(event)=>{
                        setTitle(event.target.value);
                    }}
                />
                    
                <br />
                <textarea
                    value={content}
                    style={{height:'90%', width:'100%', boxSizing:'border-box', border:'1px solid black',borderRadius:'2px', padding:'10px'}}
                    placeholder="문의 사항을 입력하세요" 
                    onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                        setContent(event.target.value);
                    }}
                />
            </div>
            <br />
            <div>
                <Button
                title="작성하기"
                onClick={writePost}
                />
            </div>
            
        </div>
    </div>
    );
}

export default PostWrite;