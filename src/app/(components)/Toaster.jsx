import toast from 'react-hot-toast';

export const showSuccessToast = (message) => {
  toast.success(message, {
    duration: 2000,
    position: 'top-right',
    style: {
      background: '#fff',
      color: '#333',
      border: '2px solid #ED47FF',
      borderRadius: '10px',
      padding: '16px',
      boxShadow: '0 4px 12px rgba(237, 71, 255, 0.15)',
      fontFamily: 'Poppins, sans-serif',
      fontSize: '16px',
      fontWeight: '500',
    },
    iconTheme: {
      primary: '#ED47FF',
      secondary: '#fff',
    },
  });
};

export const showErrorToast = (message) => {
  toast.error(message, {
    duration: 3000,
    position: 'top-right',
    style: {
      background: '#fff',
      color: '#333',
      border: '2px solid #ff4444',
      borderRadius: '10px',
      padding: '16px',
      boxShadow: '0 4px 12px rgba(255, 68, 68, 0.15)',
      fontFamily: 'Poppins, sans-serif',
      fontSize: '16px',
      fontWeight: '500',
    },
    iconTheme: {
      primary: '#ff4444',
      secondary: '#fff',
    },
  });
};

export const showLoadingToast = (message) => {
  return toast.loading(message, {
    style: {
      background: '#fff',
      color: '#333',
      border: '2px solid #ED47FF',
      borderRadius: '10px',
      padding: '16px',
      boxShadow: '0 4px 12px rgba(237, 71, 255, 0.15)',
      fontFamily: 'Poppins, sans-serif',
      fontSize: '16px',
      fontWeight: '500',
    },
  });
};

export const showInfoToast = (message) => {
  toast(message, {
    icon: 'ℹ️',
    duration: 4000,
    position: 'top-right',
    style: {
      background: '#fff',
      color: '#333',
      border: '2px solid #4444ff',
      borderRadius: '10px',
      padding: '16px',
      boxShadow: '0 4px 12px rgba(68, 68, 255, 0.15)',
      fontFamily: 'Poppins, sans-serif',
      fontSize: '16px',
      fontWeight: '500',
    },
  });
};