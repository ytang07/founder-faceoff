import { NextResponse } from 'next/server';
import { PageObjectResponse, notion } from '@/lib/notion'; // Import PageObjectResponse and the initialized client

const SPONSORS_DB_ID = '24df1f4d91688043b0bcf5fdf5fe99b3';

// Define the structure for a sponsor property
interface SponsorProperties {
  Name: { title: Array<{ plain_text: string }> };
  'Sponsorship Level': { multi_select: { name: string }[] | null }; // Corrected for multi_select
  'Image Link'?: { rich_text: Array<{ plain_text: string }> }; // Corrected for 'Image Link' and rich_text
}

// Define the structure for a sponsor object
interface Sponsor {
  name: string;
  sponsorshipLevel?: string;
  logoUrl: string;
}

export async function GET(): Promise<NextResponse> {
  try {
    const response = await notion.databases.query({
      database_id: SPONSORS_DB_ID,
    });

    console.log('Raw Notion Sponsors Response:', JSON.stringify(response.results, null, 2)); // Log raw response

    const sponsors: Sponsor[] = [];

    // Filter results to ensure we only process PageObjectResponse
    const pageObjects = response.results.filter(
      (page): page is PageObjectResponse => 'properties' in page
    );

    pageObjects.forEach((page) => {
      const properties = page.properties as unknown as SponsorProperties; // Type assertion

      const name = properties.Name?.title?.[0]?.plain_text;
      const sponsorshipLevel = properties['Sponsorship Level']?.multi_select?.[0]?.name; // Corrected for bracket notation and multi_select
      const logoUrl = properties['Image Link']?.rich_text?.[0]?.plain_text; // Corrected for 'Image Link' and rich_text

      if (name) { // Ensure only name is present to add the sponsor
        sponsors.push({
          name,
          sponsorshipLevel,
          logoUrl: logoUrl || 'https://via.placeholder.com/150', // Fallback logo if logoUrl is undefined
        });
      }
    });

    return NextResponse.json(sponsors);
  } catch (error) {
    console.error('Error fetching sponsors:', error);
    return NextResponse.json({ error: 'Failed to fetch sponsors' }, { status: 500 });
  }
}
