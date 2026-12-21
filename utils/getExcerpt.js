
export const getExcerpt = (content, limit = 40) => {
  if (!content) return "";

  const words = content.trim().split(/\s+/);

  if (words.length <= limit) return content;

  return words.slice(0, limit).join(" ") + "...";
};
