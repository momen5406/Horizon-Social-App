import React from 'react'
import Style from "./Home.module.css"
import Navbar from '../../Components/Navbar/Navbar'
import CreatePost from './../../Components/CreatePost/CreatePost';
import Post from '../../Components/Post/Post';
import MobileNavbar from '../../Components/MobileNavbar/MobileNavbar';

const Home = () => {
  return (
    <>
      <div>
        <Navbar />
        <div className='xl:w-1/3 md:w-1/2 px-5 mx-auto pb-16'>
          <CreatePost />
          <Post />
          <Post />
          <Post />
          <Post />
        </div>
        <MobileNavbar />
      </div>
    </>
  )
}

export default Home