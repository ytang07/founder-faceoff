import { Client, PageObjectResponse } from '@notionhq/client';

// Initialize Notion client with the key from environment variables
const notion = new Client({
  auth: process.env.NOTION_KEY,
});

export type { PageObjectResponse }; // Export PageObjectResponse as a type
export { notion }; // Export the initialized client

const JUDGES_DB_ID = '24df1f4d9168802aa4bed90ddf89cf60';
const SPONSORS_DB_ID = '24df1f4d91688043b0bcf5fdf5fe99b3';
const STARTUPS_DB_ID = '24cf1f4d916880338a5ff14e40d1acec';

// Helper function to extract text from Notion's rich text objects
const extractText = (richTextArray: any[]): string => {
  return richTextArray.map((item: any) => item.plain_text).join('');
};

// Function to fetch sponsors data
export const getSponsors = async (): Promise<Array<{ name: string; sponsorshipLevel: string | undefined; logoUrl: string }>> => {
  try {
    const response = await notion.databases.query({
      database_id: SPONSORS_DB_ID,
    });

    const sponsors = response.results.map((page: any) => {
      const properties = page.properties;
      const name = properties.Name?.['title']?.[0]?.plain_text;
      const sponsorshipLevel = properties.SponsorshipLevel?.['select']?.name;
      const logoUrl = properties.Logo?.['files']?.[0]?.['file']?.url; // Assuming a 'Logo' property

      return {
        name,
        sponsorshipLevel,
        logoUrl: logoUrl || 'https://via.placeholder.com/150', // Fallback logo
      };
    });

    return sponsors;
  } catch (error) {
    console.error('Error fetching sponsors:', error);
    return [];
  }
};
