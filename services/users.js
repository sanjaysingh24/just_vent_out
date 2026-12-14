"use client";


import {supabase} from "../config/supabase";

export const getUser = async()=>{
    const {data,error} = await supabase.from("users").select("*");
    console.log(data,error);
}

export const addUser = async (email, username) => {
  const { data, error } = await supabase
    .from("users")
    .upsert(
      {
        email,
        name: username,
      },
      {
        onConflict: "email",
      }
    )
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};