// import React from "react";
// import "../styles/layout.css";
// import { AgGridReact } from "ag-grid-react";
// import "ag-grid-community/styles/ag-grid.css";
// import "ag-grid-community/styles/ag-theme-alpine.css";
// import { ModuleRegistry } from 'ag-grid-community';
// import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model';
// import { SetFilterModule } from '@ag-grid-community/set-filter';
// import { CsvExportModule } from '@ag-grid-community/csv-export';

// // 필요한 모듈만 등록
// ModuleRegistry.registerModules([
//   ClientSideRowModelModule,
//   SetFilterModule,
//   CsvExportModule,
// ]);


// function PostList(props) {
//   const { posts = [], onClickItem } = props;

//   const columnDefs = [
//     {
//       headerName: "제목",
//       field: "title",
//       flex: 3,
//     },
//     {
//       headerName: "작성일",
//       field: "created_at",
//       flex: 2,
//       valueFormatter: ({ value }) => {
//         const date = new Date(value);
//         return date.toLocaleString("ko-KR", {
//           timeZone: "Asia/Seoul",
//           month: "2-digit",
//           day: "2-digit",
//           hour: "2-digit",
//           minute: "2-digit",
//         });
//       },
//     },
//   ];

//   return (
//     <div className="ag-theme-alpine" style={{ height: "100%", width: "100%" }}>
//       <AgGridReact
//         rowData={posts}
//         columnDefs={columnDefs}
//         pagination={true}
//         paginationPageSize={8}
//         domLayout="autoHeight"
//         onRowClicked={(event) => onClickItem(event.data)}
//         suppressCellFocus={true} // 셀 포커스 제거
//       />
//     </div>
//   );
// }

// export default PostList;


// ✅ 주요 변경 사항 설명
// 항목	설명
// DataGrid → AgGridReact	MUI 컴포넌트에서 AG Grid 컴포넌트로 전환
// columns → columnDefs	컬럼 정의 방식 이름이 다름
// rowData	rows 대신 AG Grid에서는 rowData 사용
// valueFormatter	날짜 포맷을 renderCell 대신 valueFormatter로 처리
// onRowClick → onRowClicked	이벤트 이름이 다름
// getRowId	따로 지정하지 않아도 _id 필드가 자동으로 ID로 사용됨 (필요 시 getRowId 설정 가능)
// 스타일	className="ag-theme-alpine"으로 테마 지정 필요
// ✅ 추가 팁

// 선택 효과를 넣고 싶다면 rowSelection="single"을 추가하세요.

// 행 hover 시 커서 변경은 CSS로 직접 처리:

// .ag-theme-alpine .ag-row:hover {
//   cursor: pointer;
// }


// 행 클릭 외 다른 액션을 넣고 싶다면 onCellClicked, onCellDoubleClicked 등 다양한 이벤트 지원

// //MUI datagrid
import React from "react";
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