import { NextResponse } from 'next/server';
import { notion, PageObjectResponse } from '@/lib/notion'; // Import the initialized client and PageObjectResponse

const JUDGES_DB_ID = '24df1f4d9168802aa4bed90ddf89cf60';

// Helper function to extract text from Notion's rich text objects
const extractText = (richTextArray: any[]): string => {
  return richTextArray.map((item: any) => item.plain_text).join('');
};

// Define the structure for a judge property
interface JudgeProperties {
  Category: { multi_select: { name: string }[] | null }; // Corrected for multi_select
  Name: { title: Array<{ plain_text: string }> };
  Company: { rich_text: Array<{ plain_text: string }> };
  'Image Link': { rich_text: Array<{ plain_text: string }> }; // Corrected for 'Image Link' and rich_text
}

// Define the structure for a judge object
interface Judge {
  name: string;
  company: string; // Changed from title
  imageUrl: string;
  category: string; // Added category
}

export async function GET(): Promise<NextResponse> {
  try {
    const response = await notion.databases.query({
      database_id: JUDGES_DB_ID,
    });

    console.log('Raw Notion Response:', JSON.stringify(response.results, null, 2)); // Log raw response

    const judgesByCategory: Record<string, Judge[]> = {};

    // Filter results to ensure we only process PageObjectResponse
    const pageObjects = response.results.filter(
      (page): page is PageObjectResponse => 'properties' in page
    );

    pageObjects.forEach((page) => {
      console.log('Processing Page Properties:', JSON.stringify(page.properties, null, 2)); // Log properties for each page
      const properties = page.properties as unknown as JudgeProperties; // Type assertion

      const category = properties.Category?.multi_select?.[0]?.name; // Corrected for multi_select
      const name = properties.Name?.title?.[0]?.plain_text;
      const company = properties.Company?.rich_text?.[0]?.plain_text; // Changed from title
      const imageUrl = properties['Image Link']?.rich_text?.[0]?.plain_text; // Corrected for 'Image Link' and rich_text

      if (category && name && company) { // Check for company instead of title
        if (!judgesByCategory[category]) {
          judgesByCategory[category] = [];
        }
        judgesByCategory[category].push({
          name,
          company, // Use company instead of title
          imageUrl: imageUrl || 'https://via.placeholder.com/150', // Fallback image
          category, // Add category
        });
      }
    });

    return NextResponse.json(judgesByCategory);
  } catch (error) {
    console.error('Error fetching judges:', error);
    return NextResponse.json({ error: 'Failed to fetch judges' }, { status: 500 });
  }
}
