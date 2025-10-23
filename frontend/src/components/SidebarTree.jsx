import * as React from 'react';
import Box from '@mui/material/Box';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';

export default function SidebarTree() {
  return (
    <Box
      sx={{
        width: 250,
        height: '100vh',
        backgroundColor: '#f4f4f4',
        borderRight: '1px solid #ddd',
        paddingTop: '20px',
        position: 'fixed',
        left: 0,
        top: 0,
      }}
    >
      <SimpleTreeView>
        <TreeItem itemId="grid" label="We are">
          <TreeItem itemId="grid-community" label="History" />
          <TreeItem itemId="grid-pro" label="CEO" />
          <TreeItem itemId="grid-premium" label="Vision" />
        </TreeItem>
        <TreeItem itemId="pickers" label="Products">
          <TreeItem itemId="pickers-community" label="Product1" />
          <TreeItem itemId="pickers-pro" label="Product2" />
        </TreeItem>
        <TreeItem itemId="charts" label="Careers">
        </TreeItem>
        <TreeItem itemId="tree-view" label="Q&A">
          <TreeItem itemId="tree-view-community" label="F&Q" />
          <TreeItem itemId="tree-view-pro" label="1:1고객센터" />
        </TreeItem>
      </SimpleTreeView>
    </Box>
  );
}
