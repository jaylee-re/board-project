import React from "react";
import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {getPosts} from '../api.js';
import PostList from "../components/postlist.jsx"
import Button from '../components/button.jsx';
import Posthead from '../components/posthead.jsx';
import SideDrawer from "../components/sidedrawer.jsx";
import Header from "../components/header.jsx";
import "../styles/layout.css";
import Box from '@mui/material/Box';



function PostMain() {
    const navigate=useNavigate()
    const [posts, setPosts] = useState(null); //상태생성
    const [drawerOpen, setDrawerOpen] = useState(false);

    // 모든 posts 불러오기 get 
    const fetchPosts = async () => {
        const data = await getPosts(); //API 호출
        setPosts(data); //상태에 저장
    }

    useEffect(() => {
    fetchPosts(); //컴포넌트 마운트 시 호출
    }, []);
//Posthead({targetUrl, onHandleClick, hideButton=false, imgSrc=Back, title}
    return (
        <Box>
        
            {/* sidebar              */}
        <SideDrawer 
        variant="temporary"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}/>

            {/* main contents */}
                <div className="box">
                    <div className='wrapper' id='main wrapper'>
                        <Posthead hideButton={true} title='1:1 문의목록' ></Posthead>

                        <br />
                        <div className='container' id='main container'>
                            <PostList
                                posts={posts} //Postlist에 props로 데이터 넘김
                                style={{ height: '100%', width: '100%' }}
                                onClickItem={(post)=>{
                                    navigate(`/posts/${post._id}`); //전달받은 props를 함수의 매개변수로 받아서 사용
                                }}
                            />
                        </div>       
                        <br />            
                        <div >
                            <Button
                                
                                title="작성하기"
                                onClick={()=>{
                                    navigate("/posts/write");
                                }}
                            />
                        </div>  
                        
                    </div>
                </div>
            </Box>
        
      
       
    
    );

}

export default PostMain;