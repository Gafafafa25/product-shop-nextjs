import {NextResponse} from "next/server";
import {createOrder} from "@/app/lib/order";

export async function POST(req: Request) {
    let body: []

    try {
        body = await req.json();
    } catch {
        return NextResponse.json({status: 400, statusText: "Invalid Request1"})
    }
    if (body === null || typeof body !== 'object') {
        return NextResponse.json({status: 400, statusText: "Invalid Request2"})
    }
    if (!("email" in body) || !("total" in body) || !("items" in body)) {
        return NextResponse.json({status: 400, statusText: "Invalid Request3"})
    }
    if (typeof body.email !== "string" || typeof body.total !== "number"  || !(Array.isArray(body.items) )|| !((body.items).every((item) => typeof item === "object"))) {
        return NextResponse.json({status: 400, statusText: "Invalid Request4"})
    }

    const order = await createOrder(body.email, body.total, body.items)

    if (!order) {
        return NextResponse.json({status: 400, statusText: "Invalid Request5"})
    }
    return NextResponse.json({email: order.email, ok: true})
}