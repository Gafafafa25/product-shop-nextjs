import {pool} from "@/app/lib/db";

export async function createOrder(email: string, total: number) {
    const result = await pool.query('' +
        'INSERT INTO orders (email, total) ' +
        'VALUES ($1, $2) ' +
        'RETURNING *', [email, total])
    return result.rows[0]
}