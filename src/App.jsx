import { Fragment, useEffect, useRef, useState } from "react";
import gitHub from "./image/b39515b6-07d5-4b04-a803-d1f8ee77c235.jpg";
import axios from "axios";

export default function App() {
  const inputValue = useRef("");
  const [notFound, setNotFound] = useState("");
  const [userData, setUserData] = useState(null);
  const [repoData, setRepoData] = useState([]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const username = inputValue.current.value.trim();
    if (username === "") return;
    try {
      const userRes = await axios.get(
        `https://api.github.com/users/${username}`
      );
      const repoRes = await axios.get(
        `https://api.github.com/users/${username}/repos`
      );
      setUserData(userRes.data);
      setRepoData(repoRes.data);
    } catch (err) {
      console.error("API chaqirishda xatolik", err);
      setNotFound("Not found ❌");
    }
  };

  return (
    <Fragment>
      <div className="nav flex justify-between items-center">
        <img
          className="w-[120px] h-[120px] rounded-full border-[7px] border-blue-400"
          src={gitHub}
          alt=""
        />
        <div className="search flex gap-[30px]">
          {userData ? (
            <h1 className="text-[40px] font-[600]">
              Repositories{" "}
              <span className="px-[12px] py-[5px] text-[25px] rounded-full bg-blue-500">
                {userData.public_repos}
              </span>
            </h1>
          ) : (
            <h1 className="text-[40px] font-[600]">Repositories</h1>
          )}
          <form onSubmit={handleSubmit} action="">
            <input
              className="w-[500px] h-[60px] rounded-[20px] bg-[#3434be] border-[2px] border-blue-400 text-[30px] px-[20px] outline-none"
              type="search"
              placeholder="Search for users"
              ref={inputValue}
            />
          </form>
        </div>
      </div>
      <section className="mt-[50px]">
        {notFound ? (
          <div className="flex items-center justify-around">
            <img
              className="rounded-full w-[350px] h-[350px] border-[13px] border-blue-400"
              src={gitHub}
              alt=""
            />
            <h1 className="text-[50px] font-[600]">
              {notFound}
            </h1>
          </div>
        ) : userData ? (
          <div className="info flex justify-between">
            <div className="img flex flex-col gap-[20px]">
              <img
                className="rounded-full w-[350px] h-[350px] border-[13px] border-blue-400"
                src={userData.avatar_url}
                alt=""
              />
              <h1 className="text-[35px] font-[600]">{userData.name}</h1>
              <a href={userData.html_url} target="_blank" className="text-[30px]">@{userData.login}</a>
              <h2 className="text-[25px]">{userData.bio}</h2>
              <div className="follow flex gap-[15px]">
                <h3 className="text-[20px]">
                  👥 {userData.followers} followers
                </h3>
                <h3 className="text-[20px]">
                  ✅{userData.following} following
                </h3>
              </div>
            </div>
            <div className="repos mt-[-30px]">
              <h1 className="text-[40px] font-[600]">Repositories:</h1>
              <div className="btn mt-[30px] grid grid-cols-3 gap-x-[20px] gap-y-[20px] overflow-scroll w-[1000px] h-[500px]">
                {repoData.map((repos) => {
                  return (
                    <a href={repos.html_url} target="_blank" className="text-center py-[5px] text-[25px] rounded-[20px] bg-blue-600 hover:text-blue-900">
                      {repos.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-around">
            <img
              className="rounded-full w-[350px] h-[350px] border-[13px] border-blue-400"
              src={gitHub}
              alt=""
            />
            <h1 className="text-[50px] font-[600]">
              Foydalanuvchi nomini kiriting
            </h1>
          </div>
        )}
      </section>
    </Fragment>
  );
}
