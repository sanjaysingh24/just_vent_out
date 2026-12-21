import {supabase} from '../config/supabase'

export const getPosts = async () => {
  const { data, error } = await supabase
    .from("posts")
    .select(`
      *,
      user:users (
        name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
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