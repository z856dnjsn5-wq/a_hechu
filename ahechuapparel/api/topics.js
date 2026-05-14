

export default async function handler(req, res) {
  const response = await fetch(
    `https://api.notion.com/v1/databases/${process.env.NOTION_DATABASE_ID}/query`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.NOTION_TOKEN}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        page_size: 3,
        sorts: [
          {
            property: "date",
            direction: "descending"
          }
        ]
      })
    }
  );

  const data = await response.json();

  const topics = data.results.map((page) => {
    const props = page.properties;

    return {
      title: props.title?.title?.[0]?.plain_text || "",
      date: props.date?.date?.start || "",
      slug: props.slug?.rich_text?.[0]?.plain_text || "",
      summary: props.summary?.rich_text?.[0]?.plain_text || ""
    };
  });

  res.status(200).json(topics);
}