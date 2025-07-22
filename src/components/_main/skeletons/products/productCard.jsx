import React from 'react';
// mui
import { Card, Skeleton, Stack, Typography } from '@mui/material';

export default function ProductCard() {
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
// import React from 'react';
// import PropTypes from 'prop-types';
// import { Card, CardMedia, Stack, Typography } from '@mui/material';

// export default function ProductCard({ product }) {
//   return (
//     <Card>
//       {product?.image?.url ? (
//         <CardMedia
//           component="img"
//           src={product.image.url}
//           alt={product.name}
//           sx={{ height: { md: 277, xs: 165 }, objectFit: 'cover', width: '100%' }}
//         />
//       ) : (
//         <div style={{ height: 165, backgroundColor: '#eee' }} />
//       )}
//       <Stack sx={{ py: 1.5, px: 1 }}>
//         <Stack direction="row" spacing={3} alignItems="center">
//           <Typography variant="subtitle1" sx={{ flex: 1 }}>
//             {product?.name || 'Product Name'}
//           </Typography>
//           <Typography variant="subtitle2" color="text.secondary">
//             ${product?.price || '0.00'}
//           </Typography>
//         </Stack>
//         <Typography variant="body2" color="text.secondary" mt={1}>
//           {product?.available ? `${product.available} available` : 'Out of stock'}
//         </Typography>
//       </Stack>
//     </Card>
//   );
// }

// ProductCard.propTypes = {
//   product: PropTypes.shape({
//     name: PropTypes.string,
//     image: PropTypes.shape({
//       url: PropTypes.string
//     }),
//     price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
//     available: PropTypes.number
//   }).isRequired
// };
