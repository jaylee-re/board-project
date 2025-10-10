import { Routes, Route } from 'react-router-dom';
import PostMain from './pages/postmain';   
import PostWrite from './pages/postwrite'; 
import PostId from './pages/postid';
import PostEdit from './pages/postedit';
import Header from './components/header';
import Login from './pages/login';
import Footer from './components/footer';
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  return (
    <div>
      
      <Header></Header>
      
        <main>
          {/* <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
            <Login />
          </GoogleOAuthProvider> */}
          <Routes>
              <Route path='/login' element={<Login/>} />
              <Route path='/' element={<PostMain/>} />
              <Route path='/posts/write' element={<PostWrite />} />
              <Route path="/posts/:postId" element={<PostId />} />
              <Route path="/posts/:postId/edit" element={<PostEdit />} />
          </Routes>
        </main>

      <Footer></Footer>
    </div>
  );
}
export default App;
