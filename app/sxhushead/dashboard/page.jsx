"use client"
import { redirect } from "next/navigation";
// import { isAdmin } from "@/lib/auth";
import { getPosts } from "../../../services/post";
import Dashboard from "./Dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // if (!(await isAdmin())) redirect("/admin/login");
  return <Dashboard initialPosts={await getPosts()} />;
}