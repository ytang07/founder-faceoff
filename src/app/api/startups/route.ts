import { NextResponse } from 'next/server';
import { PageObjectResponse, notion } from '@/lib/notion'; // Import PageObjectResponse and the initialized client

const STARTUPS_DB_ID = '24cf1f4d916880338a5ff14e40d1acec';

// Define the structure for a startup property
interface StartupProperties {
  Company: { title: Array<{ plain_text: string }> }; // Changed from Name to Company
  'Image Link': { rich_text: Array<{ plain_text: string }> }; // Corrected for 'Image Link' and rich_text
  'Website Link': { rich_text: Array<{ plain_text: string }> }; // Corrected for rich_text
}

// Define the structure for a startup object
interface Startup {
  name: string; // This will now be the company name
  imageUrl: string;
  websiteUrl: string | null; // Added for website link
}

export async function GET(): Promise<NextResponse> {
  try {
    const response = await notion.databases.query({
      database_id: STARTUPS_DB_ID,
    });

    console.log('Raw Notion Startups Response:', JSON.stringify(response.results, null, 2)); // Log raw response

    const startups: Startup[] = [];

    // Filter results to ensure we only process PageObjectResponse
    const pageObjects = response.results.filter(
      (page): page is PageObjectResponse => 'properties' in page
    );

    // Log the property names to help identify the correct image link column
    if (pageObjects.length > 0) {
      console.log('Notion API Property Names:', Object.keys(pageObjects[0].properties));
    }

    pageObjects.forEach((page) => {
      const properties = page.properties as unknown as StartupProperties; // Type assertion

      const companyName = properties.Company?.title?.[0]?.plain_text; // Use Company for company name
      const imageUrl = properties['Image Link']?.rich_text?.[0]?.plain_text; // Corrected for 'Image Link' and rich_text
      const websiteUrl = properties['Website Link']?.rich_text?.[0]?.plain_text; // Corrected for rich_text

      if (companyName) { // Ensure company name is present to add the startup
        startups.push({
          name: companyName, // Assign company name to name field
          imageUrl: imageUrl || 'https://via.placeholder.com/150', // Fallback image
          websiteUrl,
        });
      }
    });

    return NextResponse.json(startups);
  } catch (error) {
    console.error('Error fetching startups:', error);
    return NextResponse.json({ error: 'Failed to fetch startups' }, { status: 500 });
  }
}
