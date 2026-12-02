const MEDIUM_FEED_URL = "https://medium.com/feed/@almee6198";
const ARTICLE_LIMIT = 3;

function getTagValue(xml, tagName) {
  const escapedTagName = tagName.replace(":", "\\:");
  const match = xml.match(
    new RegExp(`<${escapedTagName}[^>]*>([\\s\\S]*?)<\\/${escapedTagName}>`, "i"),
  );

  if (!match) return "";

  return match[1]
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .trim();
}

function decodeXml(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'");
}

function getFirstImage(content) {
  const match = content.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? decodeXml(match[1]) : "/assets/article-placeholder.png";
}

function parseMediumFeed(xml) {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

  return items
    .map((item) => {
      const content = getTagValue(item, "content:encoded");

      return {
        title: decodeXml(getTagValue(item, "title")),
        link: decodeXml(getTagValue(item, "link")),
        imageName: getFirstImage(content),
        publishedAt: getTagValue(item, "pubDate"),
      };
    })
    .filter((article) => article.title && article.link && article.publishedAt)
    .slice(0, ARTICLE_LIMIT);
}

export async function getArticles() {
  try {
    const response = await fetch(MEDIUM_FEED_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Medium feed returned ${response.status}`);
    }

    return parseMediumFeed(await response.text());
  } catch (error) {
    console.error("Unable to load Medium articles:", error);
    return [];
  }
}
