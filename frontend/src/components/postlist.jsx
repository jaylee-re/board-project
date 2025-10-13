import React from "react";
import styled from "styled-components";
import PostListItem from "./postlistitem";
import "../styles/layout.css";
import { DataGrid } from '@mui/x-data-grid';


function PostList(props){ //post를 postlistitem에 props형태로 전달
    const {posts=[], onClickItem}=props;

    const columns = [
        { field: 'title', headerName: '제목', flex:3},
        { field: 'created_at', headerName: '작성일', flex:2,
            renderCell: (params) => {
                
            const date = new Date(params.value);
            // console.log(date)
            // 한국식 날짜와 시간으로 포맷 (예: 2023. 10. 25. 오후 12:00)
            return date.toLocaleString('ko-KR', { 
                timeZone: 'Asia/Seoul',
                month: '2-digit', 
                day: '2-digit' , 
                hour: '2-digit', 
                minute: '2-digit'
            });
        },
    },
      ];

    return (
             <div style={{height:'100%', width:'100%'}}>
                <DataGrid
                    sx={{
                        height:'100%',
                        '& .MuiDataGrid-row:hover': {cursor: 'pointer'
                        },
                        '& .MuiDataGrid-cell:focus-within':{
                            outline:'none !important;'}
                                        }}
                    
                    rows={posts} // 게시글 배열을 DataGrid의 rows로 사용
                    columns={columns} // 정의된 컬럼 사용
                    getRowId={(row) => row._id} // 각 row의 고유 ID 설정
                    initialState={{
                    pagination: {
                        paginationModel: { pageSize: 8 } 
                        
                    },
    }}
                   
                    // 3. 클릭 이벤트 연결
                    onRowClick={(params) => {
                        onClickItem(params.row); // 클릭된 row의 데이터 (post 객체)를 전달
                    }}
                />
            </div>

            
            
        
    );
}

export default PostList;