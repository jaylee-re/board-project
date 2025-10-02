import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import {createPost} from '../api'; 
import Button from "../components/button";
import "../styles/layout.css";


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
    <div className="box">

        <div className="wrapper" id='writewrapper'>
            
            <div className="head" 
            style={{
                display:'flex',
                alignItems:'center',
                width:'500px',
                padding:'0px 20px'
               
            }} >
                <div >
                    <Button
                        title="Home"
                        style={{flex:1}}
                        onClick={()=> {
                            navigate("/");
                        }}
                    />
                </div>
                <div style={{flex:1}}></div>
                    
                <div style={{flex:3}}>1:1문의하기</div>
            </div>
            <br />
            <div className="container" id='write_container'>
                <input 
                    type="text" 
                    style={{height:'8%', width:'100%', border:'1px solid black',marginBottom:'1%', borderRadius:'2px', padding:'5px'}}
                    placeholder="제목" 
                    value={title}
                    onChange={(event)=>{
                        setTitle(event.target.value);
                    }}
                />
                    
                <br />
                <textarea
                    value={content}
                    style={{height:'90%', width:'100%', border:'1px solid black',borderRadius:'2px', padding:'5px'}}
                    placeholder="문의 사항을 입력하세요" 
                    onChange={(event)=>{ //타이핑 할 때마다 상태변수 업데이트
                        setContent(event.target.value);
                    }}
                />
            </div>
            <br />
            <div>
                <Button
                title="글 작성하기"
                onClick={writePost}
                />
            </div>
            
        </div>
    </div>
    );
}

export default PostWrite;