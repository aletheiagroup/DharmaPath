const formatDate = () => {
  return new Date().toISOString().replace(/T/, ' ').replace(/\..+/, '');
};

export const logger = {
  info: (message: string, meta: Record<string, any> = {}) => {
    console.log(`[${formatDate()}] [INFO] ${message}`, Object.keys(meta).length ? meta : '');
  },
  warn: (message: string, meta: Record<string, any> = {}) => {
    console.warn(`[${formatDate()}] [WARN] ${message}`, Object.keys(meta).length ? meta : '');
  },
  error: (message: string, meta: Record<string, any> = {}) => {
    console.error(`[${formatDate()}] [ERROR] ${message}`, Object.keys(meta).length ? meta : '');
  },
};
