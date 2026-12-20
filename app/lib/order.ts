import {pool} from "@/app/lib/db";

export async function createOrder(email: string, total: number, items: string[]) {
    const result = await pool.query('' +
        'INSERT INTO orders (email, total, items) ' +
        'VALUES ($1, $2, $3::text[]) ' +
        'RETURNING *', [email, total, items])
    return result.rows[0]
}