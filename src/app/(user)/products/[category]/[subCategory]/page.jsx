// // mui
// import { Box } from '@mui/material';
// import Grid from '@mui/material/Grid';
// import Container from '@mui/material/Container';
// // next
// // lodash
// import Filter from 'src/components/_main/products/filters';
// import HeaderBreadcrumbs from 'src/components/headerBreadcrumbs';
// import ProductList from 'src/components/_main/products';

// export async function generateStaticParams() {
//   const { data } = await fetch(process.env.BASE_URL + '/api/subcategories-slugs').then((res) => res.json());
//   return data?.map((cat) => ({
//     subCategory: cat.slug,
//     category: cat.parentCategory.slug
//   }));
// }

// export async function generateMetadata({ params }) {
//   const { data: response } = await fetch(process.env.BASE_URL + '/api/subcategories/' + params.subCategory).then(
//     (res) => res.json()
//   );
//   // const images = category.images.map((img) => img.url);
//   return {
//     title: response.metaTitle,
//     description: response.metaDescription,
//     title: response.name,
//     openGraph: {
//       images: [response.cover.url]
//     }
//   };
// }

// export default async function Listing({ params }) {
//   const { category, subCategory } = params;
//   const response = await fetch(process.env.BASE_URL + `/api/subcategory-title/${subCategory}`).then((res) =>
//     res.json()
//   );
//   if (!response) {
//     notFound();
//   }
//   const { data: subCategoryData } = response;
//   return (
//     <Box>
//       <Box sx={{ bgcolor: 'background.default' }}>
//         <Container fixed>
//           <HeaderBreadcrumbs
//             heading={subCategoryData?.name}
//             links={[
//               {
//                 name: 'Home',
//                 href: '/'
//               },
//               {
//                 name: 'Products',
//                 href: '/products'
//               },
//               {
//                 name: subCategoryData?.parentCategory?.name,
//                 href: `/products/${category}`
//               },
//               {
//                 name: subCategoryData?.name
//               }
//             ]}
//           />
//           <Grid container spacing={3}>
//             <Grid
//               item
//               md={3}
//               xs={0}
//               sx={{
//                 display: { xs: 'none', md: 'block' }
//               }}
//             >
//               <Filter
//                 fetchFilters={'getFiltersBySubCategory'}
//                 subCategory={subCategoryData}
//                 category={subCategoryData.parentCategory}
//                 pathname={`${subCategory}`}
//               />
//             </Grid>
//             <Grid item md={9} xs={12}>
//               <ProductList subCategory={subCategoryData} fetchFilters={'getFiltersByCategory'} />
//             </Grid>
//           </Grid>
//         </Container>
//       </Box>
//     </Box>
//   );
// }
// mui
import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
// next
// lodash
import Filter from 'src/components/_main/products/filters';
import HeaderBreadcrumbs from 'src/components/headerBreadcrumbs';
import ProductList from 'src/components/_main/products';

export async function generateStaticParams() {
  try {
    const res = await fetch(process.env.BASE_URL + '/api/subcategories-slugs');
    if (!res.ok) {
      console.error('Failed to fetch subcategories-slugs:', res.status, res.statusText);
      return [];
    }

    const json = await res.json();
    const data = json.data;

    if (!data || !Array.isArray(data)) {
      console.error('Invalid data format in subcategories-slugs:', data);
      return [];
    }

    // Filter out invalid entries
    const validEntries = data.filter(
      (cat) => cat && cat.slug && cat.parentCategory && cat.parentCategory.slug
    );

    if (validEntries.length < data.length) {
      console.warn(`Filtered out ${data.length - validEntries.length} invalid subcategory entries`);
    }

    return validEntries.map((cat) => ({
      subCategory: cat.slug,
      category: cat.parentCategory.slug
    }));
  } catch (error) {
    console.error('Error in generateStaticParams:', error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  try {
    const res = await fetch(process.env.BASE_URL + '/api/subcategories/' + params.subCategory);
    if (!res.ok) {
      console.error('Failed to fetch metadata for', params.subCategory);
      return {};
    }
    const { data: response } = await res.json();

    if (!response) return {};

    return {
      title: response.metaTitle || response.name || 'Products',
      description: response.metaDescription || '',
      openGraph: {
        images: response.cover?.url ? [response.cover.url] : []
      }
    };
  } catch (error) {
    console.error('Error in generateMetadata:', error);
    return {};
  }
}

export default async function Listing({ params }) {
  const { category, subCategory } = params;
  const response = await fetch(process.env.BASE_URL + `/api/subcategory-title/${subCategory}`).then((res) =>
    res.json()
  );

  if (!response) {
    notFound();
  }

  const { data: subCategoryData } = response;

  return (
    <Box>
      <Box sx={{ bgcolor: 'background.default' }}>
        <Container fixed>
          <HeaderBreadcrumbs
            heading={subCategoryData?.name}
            links={[
              {
                name: 'Home',
                href: '/'
              },
              {
                name: 'Products',
                href: '/products'
              },
              {
                name: subCategoryData?.parentCategory?.name,
                href: `/products/${category}`
              },
              {
                name: subCategoryData?.name
              }
            ]}
          />
          <Grid container spacing={3}>
            <Grid
              item
              md={3}
              xs={0}
              sx={{
                display: { xs: 'none', md: 'block' }
              }}
            >
              <Filter
                fetchFilters={'getFiltersBySubCategory'}
                subCategory={subCategoryData}
                category={subCategoryData?.parentCategory}
                pathname={`${subCategory}`}
              />
            </Grid>
            <Grid item md={9} xs={12}>
              <ProductList subCategory={subCategoryData} fetchFilters={'getFiltersByCategory'} />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
