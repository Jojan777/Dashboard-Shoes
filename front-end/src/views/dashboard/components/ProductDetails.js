import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

const CartItem = ({ product, onRemove }) => {
    return (
        <div>
            <Typography variant="body1">Nombre: {product.nombre}</Typography>
            <Typography variant="body1">Precio: ${product.precio}</Typography>
            <Button variant="contained" onClick={() => onRemove(product)}>
                Eliminar
            </Button>
        </div>
    );
};

const ProductDetailsDialog = ({ open, handleClose, products, onRemove }) => {
    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>Carrito</DialogTitle>
            <DialogContent>
                {products && products.map(product => (
                    <CartItem key={product.id} product={product} onRemove={onRemove} >
                        <Typography variant="body1">Nombre: {product.nombre}</Typography>
                        <Typography variant="body1">Precio: ${product.precio}</Typography>
                    </CartItem>
                ))}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cerrar</Button>
            </DialogActions>
        </Dialog>
    );
};


export default ProductDetailsDialog;
