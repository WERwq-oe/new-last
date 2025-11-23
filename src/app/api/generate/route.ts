import { NextResponse } from "next/server";
import { generateBio, type Tone } from "@/lib/ai-logic";

export async function POST(request: Request) {
    try {
        const { input, tone } = await request.json();

        if (!input) {
            return NextResponse.json({ error: "Input is required" }, { status: 400 });
        }

        // Simulate processing delay for "AI feel"
        await new Promise((resolve) => setTimeout(resolve, 800));

        const bio = generateBio(input, tone as Tone);

        return NextResponse.json({ bio });
    } catch (error) {
        console.error("Generation error:", error);
        return NextResponse.json({ error: "Failed to generate bio" }, { status: 500 });
    }
}
