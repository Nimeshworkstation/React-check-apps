import React, { useState, useEffect } from "react";
import { PostCard, Container } from "../components/index";
import appwriteService from "../lib/config";

export default function AllPosts() {
  const allPosts = async () => {
    try {
      return await appwriteService.getPosts([]);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
      return []; // fallback value instead of crashing
    }
  };
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const result = allPosts();
    setPosts(result.documents);
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id}>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
