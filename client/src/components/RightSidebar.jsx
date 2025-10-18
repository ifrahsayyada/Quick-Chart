import React from "react";
import assets, { imagesDummyData } from "../assets/assets";

const RightSidebar = ({ selectedUser }) => {
  if (!selectedUser) return null;

  return (
    <div className={`bg-[#8185B2]/10 text-white w-72 relative overflow-y-auto ${selectedUser ? "max-md:hidden" : ""}`}>
      <div className="pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto">
        <img
          src={selectedUser?.profilePic || assets.avatar_icon}
          alt=""
          className="w-20 aspect-[1/1] rounded-full"
        />
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-medium">{selectedUser.fullName}</h1>
          <span className="w-2 h-2 rounded-full bg-green-500" />
        </div>
        <p className="px-6 text-center">{selectedUser.bio || "No bio available"}</p>
      </div>

      <hr className="border-[#ffffff50] my-4" />

      <div className="mt-2 max-h-[200px] overflow-y-auto grid grid-cols-2 gap-4 opacity-80 p-2">
        {imagesDummyData.map((url, index) => (
          <div
            key={index}
            onClick={() => window.open(url)}
            className="cursor-pointer rounded-lg overflow-hidden h-24"
          >
            <img src={url} alt={`Image ${index}`} className="w-full h-full object-cover rounded-md" />
          </div>
        ))}
      </div>
      <button className='absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-400 to-violet-600 text-white border-none text-sm font-light py-2 px-20 rounded-full cursor-pointer'>
        Logout
      </button>
    </div>

  );
};

export default RightSidebar;
