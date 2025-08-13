import React from 'react'
import Style from "./Post.module.css"
import img from "../../assets/login.jpg";
import { Ellipsis, SendHorizonal, SendHorizontal } from 'lucide-react';


const Post = () => {
  return (
    <div className="bg-background-main p-4 my-5 rounded-xl">
      <div className="flex justify-between">
        <div className="flex items-center gap-2 mb-3">
          <img
            className="w-10 rounded-full"
            src="https://img.daisyui.com/images/profile/demo/batperson@192.webp"
            alt="User Avatar"
          />
          <div className='flex flex-col'>
            <h6>Mo'men Hussein</h6>
            <span className='text-xs text-text-secondary'>3 Hours ago</span>
          </div>
        </div>
        <Ellipsis className='cursor-pointer' />
      </div>

      <img className='mb-3 rounded-xl' src={img} alt="" />

      <p className='text-xs text-text-secondary text-right mb-3'>13 Comments</p>
      <hr className="border-b-1 border-divider mb-3" />

      <div className="flex items-center gap-3 rounded-xl">
        <img
          className="w-10  rounded-full"
          src="https://img.daisyui.com/images/profile/demo/batperson@192.webp"
          alt="User Avatar"
        />
        <input
          className="text-base default-input"
          type="text"
          placeholder="Write a comment"
        />
        <button className="bg-primary-orange/20 text-primary-orange p-2 rounded cursor-pointer">
          <SendHorizontal size={24} />
        </button>
      </div>
    </div>
  )
}

export default Post