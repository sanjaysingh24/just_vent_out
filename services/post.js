import {supabase} from '../config/supabase'


export const getPosts = async ({
  page = 1,
  pageSize = 8,
  search = "",
} = {}) => {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("posts")
    .select(
      `
        *,
        user:users (
          name
        )
      `,
      { count: "exact" }
    )
    .order("created_at", { ascending: false });

  // Search directly in Supabase
  const searchTerm = search
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, " ")
    .trim();

  if (searchTerm) {
    query = query.or(
      `title.ilike.%${searchTerm}%,content.ilike.%${searchTerm}%`
    );
  }

  // Database pagination
  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  return {
    posts: data || [],
    totalPosts: count || 0,
    currentPage: page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  };
};


export const createPost = async(vent)=>{
    const {title,content,postAs,user_id} = vent;
    const { data, error } = await supabase
    .from("posts")
    .insert({
      title,
      content,
      user_id: postAs === "anonymous" ? null : user_id,
      is_anonymous: postAs === "anonymous",
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export const getPostById = async (id) => {
  const { data, error } = await supabase
    .from("posts")
    .select(`
      *,
      user:users (
        name
      )
    `)
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
};