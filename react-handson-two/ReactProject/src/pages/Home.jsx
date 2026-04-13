import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import appwriteService from "../lib/config";
import { Container, PostCard } from "../components";
export default function Home() {
  const [posts, setPosts] = useState([]);
  const allPosts = async () => {
    try {
      const result = await appwriteService.getPosts();
      if (result) setPosts(result.document);
    } catch (error) {
      console.log(Error);
      return [];
    }
  };

  useEffect(() => {
    allPosts();
  }, []);

  if (posts.length === 0) {
    <div>
      <Container>
        <div className="flex flex-wrap">
          <div className="p-2 w-full">
            <h1 className="text-2xl font-bold hover:text-gray-300">
              Login to read posts
            </h1>
          </div>
        </div>
      </Container>
    </div>;
  }
  return (
    <div className="w-full py-8">
      <div className="flex flex-wrap">
        {posts.map((post) => {
          <div key={post.$id} className="p-2 w-1/4">
            <PostCard {...post} />
          </div>;
        })}
      </div>
    </div>
  );

  return <div>Home</div>;
}
