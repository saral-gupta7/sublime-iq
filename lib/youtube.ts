import axios from "axios";

export async function searchYoutube(searchQuery: string) {
  try {
    if (!searchQuery) {
      return null;
    }

    const q = encodeURIComponent(searchQuery);

    const { data } = await axios.get(
      `https://www.googleapis.com/youtube/v3/search?key=${process.env.YOUTUBE_API_KEY}&q=${q}&videoDuration=medium&type=video&part=snippet&maxResults=1`
    );
    if (!data.items || data.items.length === 0) {
      return null;
    }
    return data.items[0].id.videoId;
  } catch (error) {
    console.error("YOUTUBE SEARCH ERROR:", error);
    return null; // Fail gracefully (don't crash the app)
  }
}
