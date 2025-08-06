import axios from 'axios';

function getToken() {
  const cname = 'token';
  if (typeof window !== 'undefined') {
    let name = cname + '=';
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return '';
  }
  return '';
}
// for hosting and production
// const baseURL = process.env.BASE_URL;
// const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
// const http = axios.create({
//   baseURL: baseURL + `/api`,
//   timeout: 30000
// });


// for testing local development
      // const baseURL = process.env.BASE_URL;
      // const baseURL = 'http://localhost:5000';
      // const baseURL = 'https://b2bfurnimart-be.onrender.com' ;
const baseURL = process.env.NEXT_PUBLIC_BASE_URL  
const http = axios.create({
  baseURL: baseURL + `/api`,
  timeout: 30000
});

http.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (Boolean(token)) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default http;
