import axios from 'axios';
import { API_ENDPOINTS } from './api/endpoints';

export { API_ENDPOINTS };

// Backend Base URL with smart auto-detection (Localhost -> port 6001, Production -> api.saisaa.com)
export const API_BASE_URL =
  import.meta.env?.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:6001/api/v1'
    : 'https://api.saisaa.com/api/v1');

/**
 * Resolves media URLs cleanly across localhost, production, and cloud environments.
 * Converts any local or insecure paths to production HTTPS endpoints when running on live site.
 */
export const resolveProductImageUrl = (url, fallback = '/images/05_shop_product_card_1.jpg') => {
  if (!url || typeof url !== 'string' || !url.trim()) return fallback;
  let resolved = url.trim();

  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  // If on live production, replace localhost:6001 with production API
  if (!isLocal && resolved.includes('localhost:6001')) {
    resolved = resolved.replace(/https?:\/\/localhost:6001/g, 'https://api.saisaa.com');
  }

  // Ensure HTTPS for production domain to prevent mixed content blocks
  if (resolved.startsWith('http://api.saisaa.com/')) {
    resolved = resolved.replace('http://api.saisaa.com/', 'https://api.saisaa.com/');
  }

  // Relative /uploads/ path
  if (resolved.startsWith('/uploads/')) {
    const base = isLocal ? 'http://localhost:6001' : 'https://api.saisaa.com';
    resolved = `${base}${resolved}`;
  }

  return resolved;
};

// Razorpay Public Client Key (Loaded via env or returned dynamically from server order endpoint)
export const RAZORPAY_KEY_ID =
  import.meta.env?.VITE_RAZORPAY_KEY_ID || '';


// Lightweight Global Network Activity Tracker for Top Progress Bar
let activeNetworkRequests = 0;
const networkListeners = new Set();

const notifyNetworkListeners = () => {
  const isLoading = activeNetworkRequests > 0;
  networkListeners.forEach((listener) => {
    try {
      listener(isLoading, activeNetworkRequests);
    } catch {
      // Ignore subscriber errors
    }
  });
};

export const subscribeNetworkLoading = (listener) => {
  networkListeners.add(listener);
  listener(activeNetworkRequests > 0, activeNetworkRequests);
  return () => {
    networkListeners.delete(listener);
  };
};

// Pre-configured Axios Client with interceptors

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT Token & track active requests
apiClient.interceptors.request.use(
  (config) => {
    if (!config.skipGlobalLoader) {
      activeNetworkRequests += 1;
      config._trackedLoader = true;
      notifyNetworkListeners();
    }
    const token = localStorage.getItem('saisaa_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    if (error.config?._trackedLoader && activeNetworkRequests > 0) {
      activeNetworkRequests -= 1;
      notifyNetworkListeners();
    }
    return Promise.reject(error);
  },
);

// Response Interceptor: Parse Unified NestJS Response & Errors
apiClient.interceptors.response.use(
  (response) => {
    if (response.config?._trackedLoader && activeNetworkRequests > 0) {
      activeNetworkRequests -= 1;
      notifyNetworkListeners();
    }
    return response.data;
  },
  (error) => {
    if (error.config?._trackedLoader && activeNetworkRequests > 0) {
      activeNetworkRequests -= 1;
      notifyNetworkListeners();
    }
    // 401 Session Expiration Guard for Admin routes
    if (
      error.response?.status === 401 &&
      typeof window !== 'undefined' &&
      window.location.pathname.startsWith('/admin') &&
      window.location.pathname !== '/admin/login'
    ) {
      localStorage.removeItem('saisaa_admin_logged_in');
      localStorage.removeItem('saisaa_admin_user');
      localStorage.removeItem('saisaa_token');
      window.location.href = '/admin/login';
    }

    const errorData = error.response?.data;
    const validationErrors = Array.isArray(errorData?.errors)
      ? errorData.errors.join(', ')
      : null;

    const errorMessage =
      validationErrors ||
      errorData?.message ||
      error.message ||
      'Unable to connect to SAISAA servers. Please try again.';

    return Promise.reject(new Error(errorMessage));
  },
);

export default {
  API_BASE_URL,
  apiClient,
  API_ENDPOINTS,
  RAZORPAY_KEY_ID,
};

