import fs from 'fs';
import path from 'path';

export async function getTopicContent(topicId: string) {
  const filePath = path.join(process.cwd(), 'src', 'content', `${topicId}.mdx`);
  
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    
    // Very basic frontmatter parser
    let content = fileContents;
    let title = "";
    let description = "";

    if (content.startsWith('---')) {
      const parts = content.split('---');
      const frontmatter = parts[1];
      content = parts.slice(2).join('---');
      
      const titleMatch = frontmatter.match(/title:\s*"(.*?)"/);
      const descMatch = frontmatter.match(/description:\s*"(.*?)"/);
      
      if (titleMatch) title = titleMatch[1];
      if (descMatch) description = descMatch[1];
    }

    return { content, title, description };
  } catch (error) {
    return null;
  }
}
