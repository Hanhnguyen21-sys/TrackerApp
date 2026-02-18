const config = {
    port: process.env.PORT || 3001,
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_key_change_in_production',
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000'
  };
  
  export default config;