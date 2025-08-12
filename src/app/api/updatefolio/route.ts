import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';


interface HomeData {
  name: string;
  tagline: string;
  githubLink: string;
  linkedinLink: string;
  email: string;
}

interface AboutData {
  aboutText: string;
  resumeLink: string;
  profilePicLink: string;
}

interface Project {
  title: string;
  description: string;
  imageLink: string;
  technologies: string[];
  githubRepo: string;
  demoLink: string;
}

interface Skill{
  name: string;
  proficiency: number;
}

interface ContactData {
  contactTagline: string;
  githubUsername: string;
  linkedinUsername: string;
  getInTouchEmail: string;
}


interface FormData{
    home: HomeData,
    about: AboutData,
    projects: Project[],
    skills: Skill[],
    contact: ContactData,
}



// Ensure the data directory exists
const ensureDirectoryExists = async (dirPath: string) => {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (error) {
    console.error('Error creating directory:', error);
    throw new Error('Failed to create data directory');
  }
};

// Validate incoming data
const validatePortfolioData = (data: FormData) => {
  if (!data.home?.name || !data.home.tagline || !data.home.email) {
    return 'Home section: Name, tagline, and email are required';
  }
  if (!data.about?.aboutText) {
    return 'About section: About text is required';
  }
  if (!data.projects?.length || data.projects.some((p: Project) => !p.title || !p.description)) {
    return 'Projects: At least one project with title and description is required';
  }
  if (!data.skills?.length || data.skills.some((s: Skill) => !s.name || s.proficiency < 0 || s.proficiency > 100)) {
    return 'Skills: At least one skill with valid name and proficiency (0-100) is required';
  }
  return null; // No errors
};

export async function POST(req: Request) {
  try {
    // Parse JSON body
    const formData = await req.json();

    // Validate data
    const validationError = validatePortfolioData(formData);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), 'data', 'folio_data.json');

    // Ensure the data directory exists
    await ensureDirectoryExists(path.dirname(filePath));

    // Read existing data (or initialize as empty object)
    let existingData = {};
    try {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      existingData = JSON.parse(fileContent);
      console.log(existingData);
    } catch (err) {
      // File doesn't exist yet, initialize as empty object
      console.log(`No existing file, creating new one ${err}`);
    }

    // Overwrite with new data (or merge if needed)
    const updatedData = formData;

    // Write back to file
    await fs.writeFile(filePath, JSON.stringify(updatedData, null, 2));

    return NextResponse.json({ message: 'Data saved successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error in /api/updatefolio:', error);
    return NextResponse.json(
      { error: `Failed to save data: ${error}` },
      { status: 400 }
    );
  }
}

// Handle CORS preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}