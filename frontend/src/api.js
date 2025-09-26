import axios from 'axios';


const BASE_URL = 'http://localhost:5000/api/posts'; //백엔드 완성주소 cf.서버 기본 주소: http://localhost:5000 (Flask 실행 주소)

// 1. 모든 게시물 조회 (Read All)
export const getPosts = async () => {
    // GET: http://localhost:5000/api/posts
    const response = await axios.get(BASE_URL);
    return response.data;
};

// 2. 게시물 생성 (Create)
export const createPost = async (newPostData) => {
    // POST: http://localhost:5000/api/posts
    const response = await axios.post(BASE_URL, newPostData);
    return response.data; // 서버에서 반환한 생성된 게시물 객체 (ID 포함)
};

// 3. 개별 게시물 조회 (Read One)
export const getPostById = async (postId) => {
    // GET: http://localhost:5000/api/posts/12345...
    const response = await axios.get(`${BASE_URL}/${postId}`);
    return response.data;
};

// 4. 게시물 수정 (Update)
export const updatePost = async (postId, updatedData) => {
    // PUT: http://localhost:5000/api/posts/12345...
    const response = await axios.put(`${BASE_URL}/${postId}`, updatedData);
    return response.data;
};

// 5. 게시물 삭제 (Delete)
export const deletePost = async (postId) => {
    // DELETE: http://localhost:5000/api/posts/12345...
    const response = await axios.delete(`${BASE_URL}/${postId}`);
    // DELETE는 보통 204 No Content를 반환하므로, 특별한 데이터는 없을 수 있습니다.
    return response.status; 
};
