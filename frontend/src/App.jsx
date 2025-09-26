import { Routes, Route } from 'react-router-dom';
import PostMain from './pages/postmain';   
import PostWrite from './pages/postwrite'; 
import PostId from './pages/postid';
import PostEdit from './pages/postedit';

function App() {
  return (
    <div>
      <header style={{ padding: '10px', textAlign: 'center' }}>Board Project</header>
      
      <main>
        <Routes>
            <Route path='/' element={<PostMain/>} />
            <Route path='/posts/write' element={<PostWrite />} />
            <Route path="/posts/:postId" element={<PostId />} />
            <Route path="/post/:postId/edit" element={<PostEdit />} />
        </Routes>
      </main>
      {/* test */}
    </div>
  );
}
export default App;
