import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CardContent, Typography, Grid, Rating, Tooltip, Fab } from '@mui/material';
import { Stack } from '@mui/system';
import { IconBasket } from '@tabler/icons';
import BlankCard from '../../../components/shared/BlankCard';

function Productos() {
    const [items, setItems] = useState([]);
    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const response = await fetch('http://localhost:3002/zapatos');
                const data = await response.json();
                const results = data;
                setItems(results);
            } catch (error) {
                console.error('Error al obtener los productos:', error);
            }
        };
        obtenerProductos();
    }, []);

    return (
        <Grid container spacing={3}>
            {items.map((product, index) => (
                <Grid item sm={12} md={4} lg={3} key={index}>
                    <BlankCard>
                        <Typography component={Link} to="/">
                        <img src={product.nombre + '.jpg'} alt="img" width="100%" />
                        </Typography>
                        <Tooltip title="Add To Cart">
                            <Fab
                                size="small"
                                color="primary"
                                sx={{ bottom: '75px', right: '15px', position: 'absolute' }}
                            >
                                <IconBasket size="16" />
                            </Fab>
                        </Tooltip>
                        <CardContent sx={{ p: 3, pt: 2 }}>
                            <Typography variant="h6">{product.nombre}</Typography>
                            <Stack direction="row" alignItems="center" justifyContent="space-between" mt={1}>
                                <Stack direction="row" alignItems="center">
                                    <Typography variant="h6">${product.precio}</Typography>
                                </Stack>
                                <Rating name="read-only" size="small" value={product.tamaño} readOnly />
                            </Stack>
                        </CardContent>
                    </BlankCard>
                </Grid>
            ))}
        </Grid>
    );
}

export default Productos;
