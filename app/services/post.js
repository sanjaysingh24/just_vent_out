import {supabase} from '../config/supabase'

export const getPosts = async()=>{
    const {data,error} = await supabase.from("posts").select("*");
    console.log(data,error);
}