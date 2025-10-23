import React , { useState } from "react";
import { Routes, Route, useLocation } from 'react-router-dom';
import PostMain from './pages/postmain';   
import PostWrite from './pages/postwrite'; 
import PostId from './pages/postid';
import PostEdit from './pages/postedit';
import Header from './components/header';
import Login from './pages/login';
import Footer from './components/footer';
import SideDrawer from "./components/sidedrawer";

function App() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isMainPage = location.pathname === '/';
  return (
    <div>
      
      {/* 공통 헤더 */}
      <Header
        showMenuIcon={isMainPage} // true일 때만 메뉴 아이콘 보여줌
        onMenuClick={() => setDrawerOpen(true)} //아이콘 누르면 drawerOpen =true
      />

      {/* Drawer는 Header 밖에서 렌더링 */}
      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
      
        <main>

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
