import { useState } from "react";

function Home() {
  const [media, setMedia] = useState("");

  const username =
    localStorage.getItem("username");

  const handleMedia = e => {
    const file = e.target.files[0];

    if (file) {
      setMedia(URL.createObjectURL(file));
    }
  };

  return (
    <div className="relative h-[80vh] rounded overflow-hidden">

      <img
        src={
          media ||
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        }
        alt=""
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40 flex justify-center items-center">
        <h1 className="text-white text-5xl font-bold">
          Welcome To {username}
        </h1>
      </div>

      <input
        type="file"
        onChange={handleMedia}
        className="absolute bottom-5 left-5 bg-white p-2 rounded"
      />
    </div>
  );
}

export default Home;