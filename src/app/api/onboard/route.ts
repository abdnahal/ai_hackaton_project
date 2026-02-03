
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from '@/lib/supabaseClient';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function GET() {
    return NextResponse.json({ message: 'Onboarding API is active' });
}

export async function POST(req: NextRequest) {
    try {
        console.log('Onboarding: Starting request processing...');
        const formData = await req.formData();
        const fullName = formData.get('fullName') as string;
        const email = formData.get('email') as string;
        const targetRole = formData.get('targetRole') as string;
        const experienceLevel = formData.get('experienceLevel') as string;
        const resumeFile = formData.get('resume') as File;

        if (!resumeFile) {
            console.error('Onboarding Error: No resume file provided');
            return NextResponse.json({ error: 'Resume file is required' }, { status: 400 });
        }

        console.log('Onboarding: Received data for', email, 'Target Role:', targetRole);

        // 1. Prepare PDF for Gemini (Multi-modal)
        const arrayBuffer = await resumeFile.arrayBuffer();
        const base64PDF = Buffer.from(arrayBuffer).toString('base64');

        // 2. Gemini Analysis & Roadmap Generation in one or two calls
        const model = genAI.getGenerativeModel({ model: 'gemini-flash-lite-latest' });

        console.log('Onboarding: Calling Gemini for Analysis and Roadmap...');

        // Comprehensive Analysis Prompt
        const prompt = `
        You are a world-class career expert and technical lead. I am providing a candidate's resume as a PDF.
        The candidate is applying for the role of "${targetRole}" at a "${experienceLevel}" level.
        
        Please perform two tasks:
        1. Deeply analyze the resume vs target role requirements for a job or internship.
        2. Create a high-quality, personalized learning roadmap.
        
        Return the result as a single VALID JSON object with this exact structure:
        {
          "analysis": {
            "summary": "Brief professional summary (3 sentences max)",
            "role_match_score": 85, // 0-100 score vs target role
            "top_strengths": ["Skill 1", "Skill 2", "Skill 3"],
            "key_gaps": [
               { "skill": "Skill Name", "gap_type": "Missing" | "Improvement Needed", "importance": "High" | "Medium" }
            ]
          },
          "roadmap": {
            "steps": [
              { 
                "title": "Step Title", 
                "description": "...", 
                "weeks": "Week 1-2",
                "resources": [
                  { "title": "Resource Name", "url": "...", "type": "video|documentation|article" }
                ]
              }
            ]
          }
        }
        Return ONLY the JSON. No preamble, no code blocks.
        `;

        const result = await model.generateContent([
            {
                inlineData: {
                    data: base64PDF,
                    mimeType: 'application/pdf'
                }
            },
            prompt
        ]);

        const responseText = result.response.text();
        console.log('Onboarding: Gemini response received');

        // Clean up response
        const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        let dataJson;
        try {
            dataJson = JSON.parse(cleanJson);
        } catch (e) {
            console.error('Onboarding: JSON parse failure', responseText);
            throw new Error('Failed to parse AI response');
        }

        // 3. Save to Supabase
        console.log('Onboarding: Saving to Supabase...');
        const { data: profile, error } = await supabase
            .from('profiles')
            .insert({
                full_name: fullName,
                email: email,
                target_role: targetRole,
                experience_level: experienceLevel,
                resume_text: "Processed via Multimodal Gemini",
                resume_analysis: JSON.stringify(dataJson.analysis),
                roadmap_data: dataJson.roadmap
            })
            .select()
            .single();

        if (error) {
            console.error('Onboarding: Supabase Error:', error);
            return NextResponse.json({ error: `Database error: ${error.message}` }, { status: 500 });
        }

        console.log('Onboarding: Success! Profile ID:', profile.id);
        return NextResponse.json({
            success: true,
            profileId: profile.id,
            roadmap: dataJson.roadmap,
            analysis: dataJson.analysis
        });

    } catch (error: any) {
        console.error('Onboarding API Error:', error);
        return NextResponse.json({ error: `Something went wrong: ${error.message}` }, { status: 500 });
    }
}
