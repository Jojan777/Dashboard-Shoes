import React, { useState, useEffect } from 'react';
import { CardContent, Typography, Grid, Rating, Tooltip, Fab, Button, Snackbar, Alert } from '@mui/material';
import { Stack } from '@mui/system';
import { IconBasket } from '@tabler/icons';
import ProductDetailsDialog from './ProductDetails';
import ShoppingCart from './ShoppingCart';
import BlankCard from '../../../components/shared/BlankCard';


function Productos() {
    const [items, setItems] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
    const [openCart, setOpenCart] = useState(false);
    const [images, setImages] = useState([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const handleAddToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);
        
        if (existingItem) {
            setCartItems(prevItems => 
                prevItems.map(item => 
                    item.id === product.id 
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                )
            );
        } else {
            setCartItems(prevItems => [...prevItems, { ...product, quantity: 1 }]);
        }
        
        setSnackbar({
            open: true,
            message: `${product.nombre} agregado al carrito`,
            severity: 'success'
        });
    };

    const handleRemoveFromCart = (product) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== product.id));
        setSnackbar({
            open: true,
            message: `${product.nombre} eliminado del carrito`,
            severity: 'info'
        });
    };

    const handleUpdateQuantity = (product, newQuantity) => {
        setCartItems(prevItems => 
            prevItems.map(item => 
                item.id === product.id 
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    const handleClearCart = () => {
        setCartItems([]);
        setSnackbar({
            open: true,
            message: 'Carrito vaciado',
            severity: 'info'
        });
    };

    const handleCloseDetailsDialog = () => {
        setOpenDetailsDialog(false);
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };
    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const response = await fetch('http://localhost:3002/zapatos');
                const data = await response.json();
                setItems(data);

                // Cargar imágenes dinámicamente
                const imagePromises = data.map(async (product) => {
                    try {
                        const img = product.imagen;
                        const imageModule = await import(`../../../assets/images/products/${img}`);
                        return { [product.imagen]: imageModule.default };
                    } catch (error) {
                        console.error('Error al cargar la imagen:', error);
                        return null;
                    }
                });
                
                const loadedImages = await Promise.all(imagePromises);
                const filteredImages = loadedImages.filter(imagen => imagen !== null);
                setImages(Object.assign({}, ...filteredImages));
            } catch (error) {
                console.error('Error al obtener los productos:', error);
            }
        };

        obtenerProductos();
    }, []);


    return (
        <>
            <Grid container spacing={4}>
                {items.map(product => (
                    <Grid item sm={12} md={4} lg={3} key={product.id}>
                        <BlankCard>
                            <Tooltip title="Agregar al carrito">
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
                                {images[product.imagen] && (
                                    <img 
                                        src={images[product.imagen]} 
                                        alt={product.nombre}
                                        style={{ 
                                            width: '100%', 
                                            height: '200px', 
                                            objectFit: 'cover',
                                            borderRadius: '8px',
                                            marginBottom: '10px'
                                        }}
                                    />
                                )}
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

            {/* Carrito de compras */}
            <ShoppingCart
                open={openCart}
                onClose={() => setOpenCart(!openCart)}
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveFromCart}
                onClearCart={handleClearCart}
                images={images}
            />

            {/* Notificaciones */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
}

export default Productos;
