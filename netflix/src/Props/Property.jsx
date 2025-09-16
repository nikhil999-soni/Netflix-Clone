import React from 'react'

export const Property = ({ currElem }) => {
  const { name, img_url, rating, description, cast, genre, watch_url } = currElem;

  return (
    <li className="mb-10 px-2 w-full md:w-1/2 lg:w-1/3 xl:w-1/4 box-border">
      <article className="border border-gray-300 rounded-xl overflow-hidden h-full flex flex-col">
        <img src={img_url} alt={name} className="w-full h-48 md:h-64 object-cover"/>
        <div className="p-4 flex-1 flex flex-col">
          <h1 className="font-semibold text-2xl mb-2">Movie: {name}</h1>
          <p className="text-sm mb-2"><span className="font-semibold">Description</span>: {description}</p>
          <p className="text-sm mb-1"><span className="font-semibold">Cast</span>: {cast}</p>
          <p className="text-sm mb-2"><span className="font-semibold">Genre</span>: {genre}</p>

          <div className="mt-auto">
            <span className={`inline-block font-semibold text-lg py-1 px-3 rounded ${rating >= 9 ? 'bg-green-500' : 'bg-yellow-500'}`}>
              Rating: {rating}
            </span>

            <a href={watch_url} target="_blank" rel="noopener noreferrer" className="block mt-3">
              <button className="w-full border p-2 text-lg bg-black text-white rounded-xl">Watch Now</button>
            </a>
          </div>
        </div>
      </article>
    </li>
  )
}
