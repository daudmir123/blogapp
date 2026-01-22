import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../appwrite/config";
import { Btn, Container } from "../components";
import parse from "html-react-parser";

function SinglePost() {
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  const { slug } = useParams();
  const userData = useSelector((state) => state.auth.userData);

  // Check if user is the author of the post
  const isAuthor = post && userData && post.userId === userData.$id;

  useEffect(() => {
    if (slug) {
      service.getPost(slug).then((post) => {
        if (post) {
          console.log("Post data:", post);
          console.log("Post userId:", post.userId);
          setPost(post);
        } else {
          navigate("/");
        }
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = async () => {
    await service.deletePost(post.$id);
    await service.deleteFile(post.featureImage);
    navigate("/");
  };
  return post ? (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
          <img
            src={service.previewFile(post.feature_image)}
            alt={post.title}
            className="rounded-xl"
          />

          {isAuthor && (
            <div className="absolute right-6 top-6">
              <Link to={`/edit-post/${post.$id}`}>
                <Btn bgColor="bg-green-500" className="mr-3">
                  Edit
                </Btn>
              </Link>
              <Btn bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Btn>
            </div>
          )}

          {!isAuthor &&
            userData &&
            console.log(
              "Not author - userData:",
              userData.$id,
              "post.userId:",
              post?.userId,
            )}
        </div>
        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold">{post.title}</h1>
        </div>
        <div className="browser-css">{parse(post.content)}</div>
      </Container>
    </div>
  ) : null;
}

export default SinglePost;
