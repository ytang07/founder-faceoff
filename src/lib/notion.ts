import { Client, PageObjectResponse } from '@notionhq/client';

// Initialize Notion client with the key from environment variables
const notion = new Client({
  auth: process.env.NOTION_KEY,
});

export type { PageObjectResponse }; // Export PageObjectResponse as a type
export { notion }; // Export the initialized client

const SPONSORS_DB_ID = '24df1f4d91688043b0bcf5fdf5fe99b3';

// Define the structure for sponsor properties
interface SponsorProperties {
  Name: { title: Array<{ plain_text: string }> };
  SponsorshipLevel: { select: { name: string } | null };
  Logo: { files: Array<{ file: { url: string } }> };
}

// Function to fetch sponsors data
export const getSponsors = async (): Promise<Array<{ name: string; sponsorshipLevel: string | undefined; logoUrl: string }>> => {
  try {
    const response = await notion.databases.query({
      database_id: SPONSORS_DB_ID,
    });

    // Filter results to ensure we only process PageObjectResponse
    const pageObjects = response.results.filter(
      (page): page is PageObjectResponse => 'properties' in page
    );

    const sponsors = pageObjects.map((page: PageObjectResponse) => { // Use PageObjectResponse type
      const properties = page.properties as unknown as SponsorProperties; // Type assertion for properties
      const name = properties.Name?.title?.[0]?.plain_text;
      const sponsorshipLevel = properties.SponsorshipLevel?.select?.name;
      const logoUrl = properties.Logo?.files?.[0]?.file?.url; // Assuming a 'Logo' property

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
