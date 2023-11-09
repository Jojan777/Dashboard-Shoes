import React, { useState, useEffect } from 'react';
import { CardContent, Typography, Grid, Rating, Tooltip, Fab, Button } from '@mui/material';
import { Stack } from '@mui/system';
import { IconBasket } from '@tabler/icons';
import ProductDetailsDialog from './ProductDetails';
import BlankCard from '../../../components/shared/BlankCard';
import zapato from '../../../assets/images/products/zapatoclasico.jpg'

function Productos() {
    const [items, setItems] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

    const handleAddToCart = (product) => {
        setCartItems(prevItems => [...prevItems, product]);
        setSelectedProduct(product);
        setOpenDetailsDialog(true);
    };

    const handleRemoveFromCart = (product) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== product.id)); // Elimina el producto del carrito
    };

    const handleCloseDetailsDialog = () => {
        setOpenDetailsDialog(false);
    };
    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const response = await fetch('http://localhost:3002/zapatos');
                const data = await response.json();
                setItems(data);

                /*        const imagePromises = data.map(async products => {
                           try {
                               const img = products.imagen;
                               const response = await import(`../../../assets/images/products/${img}`);
                               return { [products.imagen]: response.default };
                           } catch (error) {
                               console.error('Error al cargar la imagen:', error);
                               return null;
                           }
                       });
                       
       
                       const loadedImages = await Promise.all(imagePromises);
                       const filteredImages = loadedImages.filter(imagen => imagen !== null);
                       setImages(Object.assign({}, ...filteredImages)); */
            } catch (error) {
                console.error('Error al obtener los productos:', error);
            }
        };

        obtenerProductos();
    }, []);


    return (
        <Grid container spacing={4}>
            <Grid item sm={14} md={6} lg={10}>
                <div>Items en el carrito: {cartItems.length}</div>
                <Button variant="contained" onClick={() => setOpenDetailsDialog(true)}>
                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-shopping-cart-dollar" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M4 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"></path>
                        <path d="M13 17h-7v-14h-2"></path>
                        <path d="M6 5l14 1l-.575 4.022m-4.925 2.978h-8.5"></path>
                        <path d="M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5"></path>
                        <path d="M19 21v1m0 -8v1"></path>
                    </svg>
                </Button>
                {cartItems.map(product => (
                <div key={product.id}>
                    <span>{product.nombre}</span>
                    <Button variant="contained" onClick={() => handleRemoveFromCart(product)}>
                        Eliminar
                    </Button>
                </div>
            ))}
                <ProductDetailsDialog
                    open={openDetailsDialog}
                    handleClose={handleCloseDetailsDialog}
                    product={selectedProduct}
                />
            </Grid>
            {items.map(product => (
                <Grid item sm={12} md={4} lg={3} key={product.id}>
                    <BlankCard>
                        <Tooltip title="Add To Cart">
                            <Fab
                                size="small"
                                color="primary"
                                sx={{ bottom: '75px', right: '15px', position: 'absolute' }}
                                onClick={() => handleAddToCart(product)}
                            >
                                <IconBasket size="16" />
                            </Fab>
                        </Tooltip>
                        <CardContent sx={{ p: 3, pt: 2 }}>
                            <img src={zapato} alt="img" width="100%" />
                            <Typography variant="h6">{product.nombre}</Typography>
                            <Stack direction="row" alignItems="center" justifyContent="space-between" mt={1}>
                                <Stack direction="row" alignItems="center">
                                    <Typography variant="h6">${product.precio}</Typography>
                                </Stack>
                                <Rating name="read-only" size="small" value={parseFloat(product.tamaño)} readOnly />
                            </Stack>
                        </CardContent>
                    </BlankCard>
                </Grid>
            ))}
        </Grid>

    );
}

export default Productos;
