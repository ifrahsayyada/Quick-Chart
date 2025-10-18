import React, { useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const ProfilePage = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const navigate = useNavigate()
  const [name, setName] = useState('Martin Johnson')
  const [bio, setBio] = useState('This is my bio')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Profile saved: name, bio, selectedImage
    navigate('/')
  }

  return (
    <div className='min-h-screen bg-cover bg-no-repeat flex items-center justify-center'>
      <div className='w-5/6 max-w-2xl backdrop-blur-2xl text-gray-300 border-2 border-gray-600 flex items-center justify-between max-sm:flex-col-reverse rounded-lg'>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-10 flex-1">
          <h3 className="text-lg">Profile details</h3>
          <label htmlFor="avatar" className='flex items-center gap-3 cursor-pointer'>
            <input
              type="file"
              id="avatar"
              accept=".png, .jpg, .jpeg"
              hidden
              onChange={(e) => {
                const file = e.target.files[0]
                if (file) {
                  setSelectedImage(URL.createObjectURL(file))
                }
              }}
            />
            <img
              src={selectedImage || assets.avatar_icon}
              alt=""
              className="w-12 h-12 rounded-full object-cover"
            />
            <span className="text-gray-300">Upload avatar</span>
          </label>

          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-transparent border border-gray-600 p-2 rounded text-white focus:outline-none"
          />

          <textarea
            placeholder="Write profile bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="bg-transparent border border-gray-600 p-2 rounded text-white focus:outline-none resize-none"
          />

          <button
            type="submit"
            className="py-2 px-6 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer"
          >
            Save Profile
          </button>

          {/* Where we will store the selected image */}
        </form>
        <img
          className='max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10'
          src={assets.logo_icon}
          alt=""
        />
      </div>
    </div>
  )
}

export default ProfilePage