// 'use client';
// import { useState } from 'react';
// import PropTypes from 'prop-types';
// // yup
// import * as Yup from 'yup';
// // react query
// import { useMutation } from 'react-query';
// // formik
// import { Form, FormikProvider, useFormik } from 'formik';
// // mui
// import { TextField, Stack, InputAdornment, Typography } from '@mui/material';
// import { LoadingButton } from '@mui/lab';
// import { IoMdMail } from 'react-icons/io';
// // hooks
// import useIsMountedRef from 'src/hooks/useIsMountedRef';
// // api
// import * as api from 'src/services';
// // toast
// import { toast } from 'react-hot-toast';

// export default function ForgetPasswordForm({ ...props }) {
//   const { onSent, onGetEmail } = props;
//   const isMountedRef = useIsMountedRef();
//   const [loading, setloading] = useState(false);
//   const { mutate } = useMutation(api.forgetPassword, {
//     onSuccess: () => {
//       onSent();
//       toast.success('Email sent check inbox');
//       setloading(false);
//     },
//     onError: (err) => {
//       const message = JSON.stringify(err.response.data.message);
//       setloading(false);
//       toast.error(message || 'Email incorrect please try again.');
//     }
//   });

//   const ResetPasswordSchema = Yup.object().shape({
//     email: Yup.string().email('Enter valid email').required('Email is required')
//   });

//   const formik = useFormik({
//     initialValues: {
//       email: ''
//     },
//     validationSchema: ResetPasswordSchema,
//     onSubmit: async (values) => {
//       try {
//         setloading(true);
//         onGetEmail(values.email);
//         await mutate({ email: values.email, origin: window.location.origin });
//       } catch (error) {
//         if (isMountedRef.current) {
//           toast.error(error.message);
//         }
//       }
//     }
//   });

//   const { errors, touched, handleSubmit, getFieldProps } = formik;
//   return (
//     <FormikProvider value={formik}>
//       <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
//         <Stack spacing={3}>
//           <Stack gap={0.5} width={1}>
//             <Typography variant="overline" color="text.primary" for="email" component={'label'}>
//               Email
//             </Typography>
//             <TextField
//               id="email"
//               fullWidth
//               type={'text'}
//               {...getFieldProps('email')}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <IoMdMail size={24} />
//                   </InputAdornment>
//                 )
//               }}
//               error={Boolean(touched.email && errors.email)}
//               helperText={touched.email && errors.email}
//             />
//           </Stack>

//           <LoadingButton fullWidth size="large" type="submit" variant="contained" loading={loading}>
//             Send Email
//           </LoadingButton>
//         </Stack>
//       </Form>
//       {/* )} */}
//     </FormikProvider>
//   );
// }
// ForgetPasswordForm.propTypes = {
//   onSent: PropTypes.func.isRequired,
//   onGetEmail: PropTypes.func.isRequired
// };
'use client';
import React from 'react';
import PropTypes from 'prop-types';
import * as Yup from 'yup';
import { useFormik, FormikProvider, Form } from 'formik';
import { TextField, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import * as api from 'src/services';

export default function ForgetPasswordForm({ onSent, onLoading }) {
  const formik = useFormik({
    initialValues: {
      phone: ''
    },
    validationSchema: Yup.object({
      phone: Yup.string()
        .required('Phone is required')
        .matches(/^\+?[0-9]{7,15}$/, 'Enter a valid phone number'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      onLoading(true);
      try {
        await api.forgetPassword({ phone: values.phone, origin: window.location.origin });
        onSent(values.phone);
      } catch (error) {
        alert(error?.response?.data?.message || 'Failed to send reset link');
      } finally {
        setSubmitting(false);
        onLoading(false);
      }
    }
  });

  return (
    <FormikProvider value={formik}>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Stack spacing={2}>
          <TextField
            fullWidth
            id="phone"
            label="Phone Number"
            {...formik.getFieldProps('phone')}
            error={Boolean(formik.touched.phone && formik.errors.phone)}
            helperText={formik.touched.phone && formik.errors.phone}
            autoComplete="tel"
          />
          <LoadingButton fullWidth type="submit" loading={formik.isSubmitting} variant="contained">
            Send Reset Link
          </LoadingButton>
        </Stack>
      </Form>
    </FormikProvider>
  );
}

ForgetPasswordForm.propTypes = {
  onSent: PropTypes.func.isRequired,
  onLoading: PropTypes.func.isRequired,
};
