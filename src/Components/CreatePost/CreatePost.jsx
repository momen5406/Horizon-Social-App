import React from "react";
import Style from "./CreatePost.module.css";

const CreatePost = () => {
  return (
    <div className="bg-background-main flex items-center gap-3 p-4 my-5 rounded-xl">
      <img
        className="w-10 rounded-full"
        src="https://img.daisyui.com/images/profile/demo/batperson@192.webp"
        alt="User Avatar"
      />
      <input
        className="default-input"
        type="text"
        placeholder="What's Happening?"
      />
      <button className="bg-primary-orange px-4 py-2 rounded cursor-pointer">Post</button>
    </div>
  );
};

export default CreatePost;
