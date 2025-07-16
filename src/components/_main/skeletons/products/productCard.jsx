import React from 'react';
// mui
import { Box, Card, Skeleton, Stack, Typography } from '@mui/material';
import PropTypes from 'prop-types';
// export default function ProductCard() {
//   return (
//     <Card>
//       <Skeleton variant="rectangular" width="100%" sx={{ height: { md: 277, xs: 165 } }} />
//       <Stack sx={{ py: 1.5, px: 1 }}>
//         <Stack direction="row" spacing={3} alignItems="center">
//           <Skeleton variant="text" width={'100%'} />
//           <Skeleton variant="text" width={'100%'} />
//         </Stack>
//         <Typography variant="subtitle1">
//           <Skeleton variant="text" width="100px" />
//         </Typography>
//         <Typography variant="body1">
//           <Skeleton variant="text" width={120} />
//         </Typography>
//         <Skeleton variant="text" width="100px" sx={{ display: { md: 'block', xs: 'none' } }} />
//       </Stack>
//     </Card>
//   );
// }
ProductCard.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired
  }).isRequired,
  loading: PropTypes.bool
};
export default function ProductCard({ product, loading }) {
  if (loading) {
    return (
      <Card>
        <Skeleton variant="rectangular" width="100%" sx={{ height: { md: 277, xs: 165 } }} />
        <Stack sx={{ py: 1.5, px: 1 }}>
          <Stack direction="row" spacing={3} alignItems="center">
            <Skeleton variant="text" width={'100%'} />
            <Skeleton variant="text" width={'100%'} />
          </Stack>
          <Typography variant="subtitle1">
            <Skeleton variant="text" width="100px" />
          </Typography>
          <Typography variant="body1">
            <Skeleton variant="text" width={120} />
          </Typography>
          <Skeleton variant="text" width="100px" sx={{ display: { md: 'block', xs: 'none' } }} />
        </Stack>
      </Card>
    );
  }

  return (
    <Card>
      <Box
        component="img"
        src={product.image} // ✅ this should be the correct image path
        alt={product.name}
        sx={{
          width: '100%',
          height: { md: 277, xs: 165 },
          objectFit: 'cover'
        }}
      />
      <Stack sx={{ py: 1.5, px: 1 }}>
        <Typography variant="subtitle1">{product.name}</Typography>
        <Typography variant="body1">${product.price}</Typography>
      </Stack>
    </Card>
  );
}
