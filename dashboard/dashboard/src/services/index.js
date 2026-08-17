// =============================================
// File: src/services/index.js
// Main export file for all services
// =============================================

export { default as authService } from './authService';
export { default as productService } from './productService';
export { default as categoryService } from './categoryService';
export { default as discountService } from './discountService';
export { default as orderService } from './orderService';
export { default as dashboardService } from './dashboardService';

// // =============================================
// // File: src/hooks/useApi.js
// // Custom hook for API calls with loading states
// // =============================================

// import { useState, useEffect } from 'react';
// import { message } from 'antd';

// const useApi = (apiFunc, immediate = true) => {
//   const [data, setData] = useState(null);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(immediate);

//   const execute = async (...args) => {
//     setLoading(true);
//     setError(null);
    
//     try {
//       const result = await apiFunc(...args);
//       setData(result);
//       return result;
//     } catch (err) {
//       setError(err);
//       message.error(err.message || 'An error occurred');
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (immediate) {
//       execute();
//     }
//   }, []);

//   return { data, error, loading, execute };
// };

// export default useApi;