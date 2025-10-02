import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {getPosts} from '../api.js';
import PostList from "../components/postlist.jsx"
import Button from '../components/button.jsx';
import "../styles/layout.css";



function PostMain() {
    const navigate=useNavigate()
    const [posts, setPosts] = useState(null); //상태생성

    // 모든 posts 불러오기 get 
    const fetchPosts = async () => {
        const data = await getPosts(); //API 호출
        setPosts(data); //상태에 저장
    }

    useEffect(() => {
    fetchPosts(); //컴포넌트 마운트 시 호출
    }, []);

    return (
    <div className="box">
        <div className='wrapper' id='main wrapper'>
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
                    
                <div style={{flex:3}}>1:1문의 목록</div>
            </div>
            <br />
            <div className='container' id='main container'>
                <PostList
                    posts={posts} //Postlist에 props로 데이터 넘김
                    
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
    );

}
// [PostMain 컴포넌트]
//  └── (1) API에서 posts 데이터를 가져옴 (useEffect + useState)
//  └── (2) 그 데이터를 <PostList posts={posts} />로 넘김
//             ↓
// [PostList 컴포넌트]
//  └── (3) props로 받은 posts를 map 돌려서 리스트 출력
export default PostMain;