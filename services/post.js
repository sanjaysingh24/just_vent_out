import {supabase} from '../config/supabase'

export const getPosts = async()=>{
    const {data,error} = await supabase.from("posts").select("*");
    console.log(data,error);
}

export const createPost = async(vent)=>{
    const {title,content,postAs,email} = vent;
    const { data, error } = await supabase
    .from("posts")
    .insert({
      title,
      content,
      user_id: postAs === "anonymous" ? null : email,
      is_anonymous: postAs === "anonymous",
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}