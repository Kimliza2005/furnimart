// import React from 'react';
// // components
// import RootStyled from './styled';
// // material
// import { Box, ListSubheader, ListItem } from '@mui/material';
// import NextLink from 'next/link';
// import PropTypes from 'prop-types';
// IconBullet.propTypes = {
//   type: PropTypes.string.isRequired
// };
// function IconBullet({ type = 'item' }) {
//   return (
//     <Box className="icon-bullet-main">
//       <Box component="span" className={`icon-bullet-inner ${type !== 'item' && 'active'}`} />
//     </Box>
//   );
// }
// MenuDesktopList.propTypes = {
//   parent: PropTypes.object.isRequired,
//   onClose: PropTypes.func.isRequired
// };
// export default function MenuDesktopList({ ...props }) {
//   const { parent, onClose } = props;

//   return (
//     <RootStyled disablePadding>
//       <>
//         <ListSubheader
//           disableSticky
//           disableGutters
//           className="list-subheader"
//           onClick={() => {
//             onClose();
//           }}
//           component={NextLink}
//           href={'/products/' + parent?.slug}
//         >
//           {parent?.name}
//         </ListSubheader>
//         {parent?.subCategories?.map((subCategory) => (
//           <React.Fragment key={Math.random()}>
//             <ListItem
//               className="list-item"
//               onClick={() => {
//                 onClose();
//               }}
//               component={NextLink}
//               href={`/products/${parent?.slug}/${subCategory?.slug}`}
//             >
//               <IconBullet />

//               {subCategory?.name}
//             </ListItem>
//           </React.Fragment>
//         ))}
//       </>
//     </RootStyled>
//   );
// }
import React from 'react';
import PropTypes from 'prop-types';
import RootStyled from './styled';
import { Box, ListSubheader, ListItem } from '@mui/material';
import NextLink from 'next/link';

function IconBullet({ type = 'item' }) {
  return (
    <Box className="icon-bullet-main">
      <Box component="span" className={`icon-bullet-inner${type !== 'item' ? ' active' : ''}`} />
    </Box>
  );
}

IconBullet.propTypes = {
  type: PropTypes.string
};

MenuDesktopList.propTypes = {
  parent: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired
};

export default function MenuDesktopList({ parent, onClose }) {
  return (
    <RootStyled disablePadding>
      <ListSubheader
        disableSticky
        disableGutters
        className="list-subheader"
        onClick={onClose}
        component={NextLink}
        href={`/products/${parent?.slug}`}
      >
        {parent?.name}
      </ListSubheader>
      {parent?.subCategories?.map((subCategory) => (
        <ListItem
          className="list-item"
          key={subCategory._id || subCategory.slug}
          onClick={onClose}
          component={NextLink}
          href={`/products/${parent?.slug}/${subCategory?.slug}`}
        >
          <IconBullet />
          {subCategory?.name}
        </ListItem>
      ))}
    </RootStyled>
  );
}
