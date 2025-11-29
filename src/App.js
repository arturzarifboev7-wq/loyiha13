import React, { useState } from "react";
import Salom from "./artur";


export default function App() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Mening dostim Alisher u It ga 2 yildan beri keladi lekn haligacha hech nima organmagan.." },
    { id: 2, title: "abdusharipova boryaxon u zor dost." },
    { id: 3, title: "Mening dostim Dilshod. U BMW mashinalariga qiziqadi." }
  ]);

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-16 px-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-center text-5xl font-black text-white mb-16">
          Dostlarim haqida
        </h1>

        <div className="space-y-12">
        <Salom name = "Artur"/>
        <Salom name = "Borya"/> 
          {posts.find(p => p.id === 1) && (
            <div className="group relative bg-gradient-to-r from-rose-600 to-pink-600 rounded-3xl p-10 shadow-2xl 
                            transform hover:-translate-y-3 hover:shadow-rose-500/50 transition-all duration-500">
              <div className="absolute inset-0 bg-white/10 rounded-3xl blur-xl absolute scale-105 group-hover:scale-110 transition"></div>
              <div className="relative">
                <p className="text-white text-2xl md:text-3xl font-bold leading-relaxed mb-8">
                  {posts[0].title}
                </p>
                <button
                  onClick={() => deletePost(1)}
                  className="px-8 py-4 bg-white text-rose-600 font-bold text-lg rounded-2xl hover:bg-gray-100 transition"
                >
                  O‘chirish
                </button>
              </div>
            </div>
          )}

          {posts.find(p => p.id === 2) && (
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-10 shadow-2xl 
                            transform hover:-translate-y-3 hover:shadow-amber-500/60 transition-all duration-500">
              <p className="text-white text-3xl md:text-4xl font-extrabold leading-snug mb-8 drop-shadow-lg">
                {posts[1].title}
              </p>
              <button
                onClick={() => deletePost(2)}
                className="px-10 py-4 bg-black/30 backdrop-blur-sm text-white font-bold text-lg rounded-2xl 
                           hover:bg-black/50 border border-white/30 transition"
              >
                Yo‘q qilish
              </button>
            </div>
          )}

          {posts.find(p => p.id === 3) && (
            <div className="group relative bg-black/60 backdrop-blur-xl border-2 border-cyan-400 rounded-3xl p-10 
                            shadow-2xl shadow-cyan-500/30 transform hover:-translate-y-3 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-xl opacity-40 
                              group-hover:opacity-70 transition"></div>
              <div className="relative">
                <p className="text-cyan-300 text-2xl md:text-3xl font-bold leading-relaxed mb-8 drop-shadow-2xl">
                  {posts[2].title}
                </p>
                <button
                  onClick={() => deletePost(3)}
                  className="px-10 py-4 bg-cyan-500 text-black font-bold text-lg rounded-2xl hover:bg-cyan-400 
                             shadow-lg hover:shadow-cyan-400/50 transition"
                >
                  DELETE
                </button>
              </div>
            </div>
          )}

        </div>

        {posts.length === 0 && (
          <div className="text-center mt-20">
            <p className="text-white/50 text-4xl font-bold">
              Hammasi o‘chirildi... Tinchlik bo‘ldi
            </p>
          </div>
        )}

      </div>
    </div>
  );
};