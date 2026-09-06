import {supabase} from '../config/supabase'

export const getPosts = async()=>{
    const {data,error} = await supabase.from("posts").select("*");
    console.log(data,error);
}

export const createPost = async(vent)=>{
    const {content,language,postAs} = vent;
    if(postAs==="anonymous"){
        
    }
    console.log('New vent',vent);
}