import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import service from "../../appwrite/config";
import { Btn, Input, RTE, Select } from "../index";

function PostForm({ post }) {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const { register, handleSubmit, setValue, getValues, watch, control } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.$id || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const submit = async (data) => {
    if (post) {
      const file = data.image[0]
        ? await service.uploadFile(data.image[0])
        : null;

      if (file) {
        await service.deleteFile(post.feature_image);
      }

      const dbPost =  await service.updatePost(post.$id, {
        ...data,
        feature_image: file ? file.$id : post.feature_image,
      });
      if (dbPost) {
        navigate(`/post/${dbPost.$id}`);
      }
    } else {
      const file = data.image?.[0]
        ? await service.uploadFile(data.image[0])
        : null;

      const fieldId = file.$id;
      data.feature_image = fieldId;

      const dbPost = await service.createPost({
        ...data,
        userId: String(userData.$id),
      });
      if (dbPost) {
        navigate(`/post/${dbPost.$id}`);
      }
    }
  };

  const createSlug = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, "-");
    }
    return " ";
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title")
        setValue("slug", createSlug(value.title, { shouldValidate: true }));
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [watch, createSlug, setValue]);
  return (
    <form onSubmit={handleSubmit(submit)}>
      <h1>hi{userData.$id}</h1>

      <div className="w-2/3 px-2">
        <Input
          label="Title"
          placeholder="Enter Title"
          className="mb-4"
          type="text"
          {...register("title", {
            required: true,
          })}
        />
        <Input
          label="slug"
          placeholder="slug"
          className="mb-4"
          onInput={(e) => {
            // ye setValue(createSlug(e.currentTarget.value)); samjou
            setValue("slug", createSlug(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
          {...register("slug", {
            required: true,
          })}
        />
        <RTE
          label="content"
          name="content"
          control={control}
          //   yeh defaultValue={getValues("content")} b samjou
          defaultValue={getValues("content")}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          fileType="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <img
            className="rounded-lg"
            src={service.previewFile(post.feature_image)}
            alt={post.title}
          />
        )}
        <Select
          label="Status"
          className="mb-4"
          options={["active", "pending"]}
          {...register("status", {
            required: true,
          })}
        />
        <Btn
          type="submit"
          bgColor={post ? "bg-green-500" : undefined}
          className="w-full"
        >
          {post ? "Update" : "Submit"}
        </Btn>
      </div>
    </form>
  );
}

export default PostForm;
