import { Github, Linkedin, Twitter } from "lucide-react";
import { FaHtml5 } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { TbWorldWww } from "react-icons/tb";
import { FaGithubSquare } from "react-icons/fa";
export default function Home() {
  return (
    <div>
      <nav className="py-4 px-8 flex flex-col bg-emerald-100 sm:flex-row gap-x-16  sm:items-center ">
        <div className="text-3xl flex-row flex font-bold">
          <h2>Web</h2>
          <span className="text-emerald-600">Dev</span>
        </div>
        <div className="flex gap-x-3 text-lg font-medium">
          <a href="#Home">Home</a>
          <a href="#Skills">Skills</a>
          <a href="#About">About</a>
          <a href="#Projects">Projects</a>
        </div>
      </nav>

      <div className="flex py-24 bg-emerald-100">
        <div className="md:grid-cols-2 grid md:items-center md:gap-8">
          <article className="px-8 tracking-wider">
            <h1 className="text-7xl font-bold">I'm John</h1>
            <p className="text-slate-700 text-3xl mt-4 font-medium">
              Front-End Developer
            </p>
            <p className="text-slate-700 text-lg mt-2 font-medium">
              Turning Ideas Into Interactive Reality
            </p>
            <div className="flex gap-x-4 mt-4 text-white text-2xl">
              <Github className="bg-slate-700 rounded-sm p-1 hover:bg-black cursor-pointer" />
              <Linkedin className="bg-slate-700 rounded-sm p-1 hover:bg-black cursor-pointer" />
              <Twitter className="bg-slate-700 rounded-sm p-1 hover:bg-black cursor-pointer" />
            </div>
          </article>
          <article className="hidden md:block ">
            <img
              className="h-80 lg:h-96"
              src="https://react-vite-proj-18-tailwind-portfolio.netlify.app/assets/hero-01dff752.svg"
              alt="hero-image"
            />
          </article>
        </div>
      </div>

      <section className="py-20 items-center px-8 bg-gray-50">
        <div className="border-b border-gray-200 pb-5">
          <h2 className="text-3xl font-medium tracking-wider capitalize">
            Tech Stack
          </h2>
        </div>
        <div className="py-16  grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <article className="">
            <FaHtml5
              className="w-16 h-16 text-emerald-500"
              stroke="currentcolor"
            />
            <h4 className="mt-6 font-bold">HTML&CSS</h4>
            <p className="mt-2 text-slate-500 font-medium">
              Highly skilled in HTML & CSS, adeptly crafting visually appealing
              and responsive websites for optimal user experiences.
            </p>
          </article>
          <article>
            <IoLogoJavascript
              className="w-16 h-16 text-emerald-500"
              stroke="currentcolor"
            />
            <h4 className="mt-6 font-bold">Javascript</h4>
            <p className="mt-2 text-slate-500 font-medium">
              Expertise in JavaScript, building interactive and dynamic web
              applications with a focus on seamless user interactions and
              functionality
            </p>
          </article>
          <article>
            <FaReact
              className="w-16 h-16  text-emerald-500"
              stroke="currentcolor"
            />
            <h4 className="mt-6 font-bold">React</h4>
            <p className="mt-2 text-slate-500 font-medium">
              Advanced proficiency in React, developing efficient and
              interactive front-end applications with a strong emphasis on
              component-based architecture.
            </p>
          </article>
        </div>
      </section>
      <section className="bg-white py-20 px-8">
        <div className="items-center grid md:grid-cols-2 gap-16">
          <img
            className="w-full h-64"
            src="https://react-vite-proj-18-tailwind-portfolio.netlify.app/assets/about-03f57d6e.svg"
            alt="about image"
          />
          <article>
            <div className="border-b border-gray-200 pb-5">
              <h2 className="text-3xl font-medium tracking-wider capitalize">
                Code And Coffee
              </h2>
            </div>
            <p className="text-slate-600 leading-loose mt-8">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sint
              maiores itaque doloribus asperiores dolorum quas voluptates
              distinctio, porro beatae quam provident libero animi totam,
              praesentium voluptatem corrupti dignissimos ipsum accusantium!
            </p>
          </article>
        </div>
      </section>
      <section className="py-20 px-8 items-center">
        <div className="border-b border-gray-200 pb-5">
          <h2 className="text-3xl font-medium tracking-wider capitalize">
            web creations
          </h2>
        </div>
        <div className="py-16 grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <article className="bg-white rounded-lg shadow-md hover:shadow-xl duration-300">
            <img
              className="w-full object-cover rounded-t-lg"
              src="https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="first-article"
            />
            <div className="capitalize p-8">
              <h2 className="text-xl font-medium tracking-wider ">
                first project
              </h2>
              <p className="mt-4 text-slate-700 leading-loose">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Asperiores aperiam porro impedit tenetur quo hic omnis doloribus
                dolores enim deleniti.
              </p>
              <div className="flex gap-x-4 mt-4 text-slate-500">
                <a href="https://react-projects.netlify.app/">
                  <TbWorldWww className="h-8 w-8" fill="currentcolor" />
                </a>
                <a href="https://github.com/john-smilga">
                  <FaGithubSquare className="h-8 w-8" />
                </a>
              </div>
            </div>
          </article>
          <article className="bg-white rounded-lg shadow-md hover:shadow-xl duration-300">
            <img
              className="w-full object-cover rounded-t-lg"
              src="https://images.pexels.com/photos/2148222/pexels-photo-2148222.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="first-article"
            />
            <div className="capitalize p-8">
              <h2 className="text-xl font-medium tracking-wider ">
                second project
              </h2>
              <p className="mt-4 text-slate-700 leading-loose">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Asperiores aperiam porro impedit tenetur quo hic omnis doloribus
                dolores enim deleniti.
              </p>
              <div className="flex gap-x-4 mt-4 text-slate-500">
                <a href="https://react-projects.netlify.app/">
                  <TbWorldWww className="h-8 w-8" fill="currentcolor" />
                </a>
                <a href="https://github.com/john-smilga">
                  <FaGithubSquare className="h-8 w-8" />
                </a>
              </div>
            </div>
          </article>
          <article className="bg-white rounded-lg shadow-md hover:shadow-xl duration-300">
            <img
              className="w-full object-cover rounded-t-lg"
              src="https://images.pexels.com/photos/12883026/pexels-photo-12883026.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="first-article"
            />
            <div className="capitalize p-8">
              <h2 className="text-xl font-medium tracking-wider ">
                third project
              </h2>
              <p className="mt-4 text-slate-700 leading-loose">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Asperiores aperiam porro impedit tenetur quo hic omnis doloribus
                dolores enim deleniti.
              </p>
              <div className="flex gap-x-4 mt-4 text-slate-500">
                <a href="https://react-projects.netlify.app/">
                  <TbWorldWww className="h-8 w-8" fill="currentcolor" />
                </a>
                <a href="https://github.com/john-smilga">
                  <FaGithubSquare className="h-8 w-8" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
