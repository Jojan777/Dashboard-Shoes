import React from 'react';
import { Grid, Box } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';

// components


import Blog from './components/Blog';
import MonthlyEarnings from './components/MonthlyEarnings';
import ProductDetailsDialog from './components/ProductDetails';


const Dashboard = () => {
  return (
    <PageContainer title="Rebook" description="this is Dashboard">
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={4}>
          <ProductDetailsDialog></ProductDetailsDialog>
          </Grid>
          <Grid item xs={12} lg={8}>
          </Grid>
          <Grid item xs={12}>
            <Blog />
          </Grid>
          <Grid item xs={12}>
            <MonthlyEarnings></MonthlyEarnings>
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Dashboard;
