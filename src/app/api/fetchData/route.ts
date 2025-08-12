import {promises as fs} from 'fs';
import { NextResponse } from 'next/server';
import path from 'path';

const pathDir=path.join(process.cwd(),'data','folio_data.json');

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

export async function GET(req:Request){
    try{
        console.log(req)
        await ensureDirectoryExists(path.dirname(pathDir));
        const fileContent = await fs.readFile(pathDir, 'utf-8');
        const existingData = JSON.parse(fileContent);
        console.log(existingData);
        
        return NextResponse.json({message: 'Data Fetched Successfully' , formData: existingData},{status:200});
    }catch(err){
        return NextResponse.json({message: `error occurred: ${err}`},{status:400});
    }
}