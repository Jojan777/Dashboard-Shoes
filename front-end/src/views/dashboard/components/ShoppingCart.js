import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Button,
  Divider,
  Badge,
  Fab,
  Card,
  CardContent,
  Grid,
  TextField,
  Alert
} from '@mui/material';
import {
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  ShoppingCart as ShoppingCartIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 400,
    padding: theme.spacing(2),
    [theme.breakpoints.down('sm')]: {
      width: '100%',
    },
  },
}));

const CartItem = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '&:last-child': {
    marginBottom: 0,
  },
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    boxShadow: theme.shadows[4],
    transform: 'translateY(-2px)',
  },
}));

const QuantityControl = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const ShoppingCart = ({
  open,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  images
}) => {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.precio * (item.quantity || 1));
    }, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.quantity || 1);
    }, 0);
  };

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) {
      onRemoveItem(item);
    } else {
      onUpdateQuantity(item, newQuantity);
    }
  };

  return (
    <>
      {/* Botón flotante del carrito */}
      <Fab
        color="primary"
        aria-label="shopping cart"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          zIndex: 1000,
        }}
        onClick={onClose}
      >
        <Badge badgeContent={getTotalItems()} color="error">
          <ShoppingCartIcon />
        </Badge>
      </Fab>

      {/* Drawer del carrito */}
      <StyledDrawer
        anchor="right"
        open={open}
        onClose={onClose}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" component="h2">
              🛒 Carrito de Compras
            </Typography>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Lista de productos */}
          <Box sx={{ flex: 1, overflow: 'auto' }}>
            {cartItems.length === 0 ? (
              <Alert severity="info" sx={{ mt: 2 }}>
                Tu carrito está vacío. ¡Agrega algunos productos!
              </Alert>
            ) : (
              <List>
                {cartItems.map((item, index) => (
                                     <CartItem key={`${item.id}-${index}`}>
                     <CardContent sx={{ py: 1 }}>
                       <Grid container spacing={2} alignItems="center">
                         <Grid item xs={2}>
                           {images[item.imagen] ? (
                             <img 
                               src={images[item.imagen]} 
                               alt={item.nombre}
                               style={{ 
                                 width: '60px', 
                                 height: '60px', 
                                 objectFit: 'cover',
                                 borderRadius: '8px',
                                 border: '1px solid #e0e0e0'
                               }}
                             />
                           ) : (
                             <Box
                               sx={{
                                 width: '60px',
                                 height: '60px',
                                 borderRadius: '8px',
                                 border: '1px solid #e0e0e0',
                                 display: 'flex',
                                 alignItems: 'center',
                                 justifyContent: 'center',
                                 backgroundColor: '#f5f5f5',
                                 color: '#999'
                               }}
                             >
                               🥾
                             </Box>
                           )}
                         </Grid>
                         <Grid item xs={6}>
                           <Typography variant="subtitle1" fontWeight="bold">
                             {item.nombre}
                           </Typography>
                           <Typography variant="body2" color="text.secondary">
                             {item.tipo} • {item.color} • Talla {item.tamaño}
                           </Typography>
                           <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                             ${item.precio}
                           </Typography>
                           <Typography variant="body2" color="text.secondary">
                             Subtotal: ${(item.precio * (item.quantity || 1)).toFixed(2)}
                           </Typography>
                         </Grid>
                        <Grid item xs={4}>
                          <QuantityControl>
                            <IconButton
                              size="small"
                              onClick={() => handleQuantityChange(item, (item.quantity || 1) - 1)}
                            >
                              <RemoveIcon />
                            </IconButton>
                            <TextField
                              size="small"
                              value={item.quantity || 1}
                              onChange={(e) => {
                                const value = parseInt(e.target.value) || 1;
                                handleQuantityChange(item, value);
                              }}
                              sx={{ width: 60 }}
                              inputProps={{ min: 1, style: { textAlign: 'center' } }}
                            />
                            <IconButton
                              size="small"
                              onClick={() => handleQuantityChange(item, (item.quantity || 1) + 1)}
                            >
                              <AddIcon />
                            </IconButton>
                          </QuantityControl>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => onRemoveItem(item)}
                            sx={{ mt: 1 }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </CartItem>
                ))}
              </List>
            )}
          </Box>

          {/* Resumen y botones */}
          {cartItems.length > 0 && (
            <>
              <Divider sx={{ my: 2 }} />
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">Total ({getTotalItems()} items):</Typography>
                  <Typography variant="h6" color="primary" fontWeight="bold">
                    ${calculateTotal().toFixed(2)}
                  </Typography>
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Button
                      variant="outlined"
                      color="error"
                      fullWidth
                      onClick={onClearCart}
                    >
                      Vaciar Carrito
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      onClick={() => {
                        alert('¡Función de checkout próximamente!');
                      }}
                    >
                      Finalizar Compra
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </>
          )}
        </Box>
      </StyledDrawer>
    </>
  );
};

export default ShoppingCart;
