import React, {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById,  deletePost} from '../api'; 
import Button from '../components/button';
import "../styles/layout.css";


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
        return <div></div>;
    }

    return(
        <div className="box">
                    
            <div className="wrapper" id='post wrapper'>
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
                        
                    <div style={{flex:3}}>1:1 문의내용</div>
                </div>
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