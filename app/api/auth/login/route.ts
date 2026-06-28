import { apiRequest } from "@/lib/api/apiRequest";
import { ResponseData } from "@/types/common";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const res = await apiRequest(
            "/auth/login",
            {
                method: "POST",
                body: JSON.stringify(body)
            }
        ) as ResponseData<{ token: string }>;

        const response = NextResponse.json(res);

        response.cookies.set("access_token", res.data?.token || "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60
        });

        return response;

    } catch (error: unknown) {
        console.log("err - ", error);
        const err = error as { status: number };
        return NextResponse.json(err, { status: err.status || 500 });
    }
}