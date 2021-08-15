module.exports = {
    api_url: process.env.API_URL || 'http://localhost:3001/api',
    database: process.env.DB_NAME || 'deliveryMuch',
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    dialect: process.env.DB_DIALECT || 'postgres',
    port: process.env.APP_PORT || 3001
}