import React, { useState, useEffect } from "react";
import { Container, PostForm } from "../components";
import appwriteService from "../lib/config";
import { useNavigate, useParams } from "react-router";

export default function EditPost() {
  const [post, setPost] = useState([]);
  const { slug } = useParams();
  const navigate = useNavigate();

  const editPost = async (data) => {
    try {
      const result = await appwriteService.getPost(data);
      if (result) {
        setPost(result.document);
        return result.document;
      }
    } catch (error) {
      console.log("We found an error", error);
    }
  };

  useEffect(() => {
    if (slug) {
      editPost(slug);
    } else {
      navigate("/");
    }
  }, [navigate, slug]);
  return post ? (
    <div>
      <Container>
        <PostForm post={post} />
      </Container>
    </div>
  ) : null;
}
