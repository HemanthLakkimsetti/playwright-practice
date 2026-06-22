import mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export async function queryDatabase(query: string, params: any[] = []) {
    // Create the connection
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: Number(process.env.DB_PORT) || 3306
    });

    try {
        // Execute the query
        const [rows] = await connection.execute(query, params);
        return rows;
    } catch (error) {
        console.error('Database query failed:', error);
        throw error;
    } finally {
        // Always close the connection when done
        await connection.end();
    }
}