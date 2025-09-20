import {GoogleGenerativeAI} from "@google/generative-ai"
import config from "../../config";

export const generateAIContent = async (prompt: string) => {
    // If API key is not configured, skip AI enrichment gracefully
    if (!config.googleGenAI) {
        console.warn("[GenAI] GEMINI_API_KEY not configured. Skipping AI enrichment.");
        return null;
    }

    // try {
    //     const genAI = new GoogleGenerativeAI(config.googleGenAI)
    //     const model = genAI.getGenerativeModel({model: "gemini-1.5-flash"})
    //
    //     // Add a soft timeout so we don't block DB transactions indefinitely
    //     const timeoutMs = 8000;
    //     const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs));
    //     const generatePromise = (async () => {
    //         const result = await model.generateContent(prompt)
    //         const res = result.response.text()
    //         console.log('res', res)
    //
    //         return res;
    //     })();
    //
    //     const responseText = await Promise.race([generatePromise, timeoutPromise]) as string | null;
    //
    //     if (responseText === null) {
    //         console.warn(`[GenAI] generateContent timed out after ${timeoutMs}ms. Skipping AI enrichment.`);
    //         return null;
    //     }
    //
    //     try {
    //         const data = JSON.parse(responseText);
    //         console.log("Medicine Enriched Data:", data);
    //         return data;
    //     } catch (e) {
    //         console.error("[GenAI] Failed to parse JSON response:", responseText);
    //         return null;
    //     }
    // } catch (err: any) {
    //     console.error("[GenAI] Error during generateContent:", err?.message || err);
    //     return null;
    // }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({model: "gemini-1.5-flash"});

    const result = await model.generateContent("Hello Gemini, say hi in JSON.");
    console.log(result.response.text());
}