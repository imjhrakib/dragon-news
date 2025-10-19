import React from "react";
import { FaEye, FaRegBookmark, FaStar } from "react-icons/fa";
import { IoMdShare } from "react-icons/io";

const NewsCard = ({ news }) => {
  const { title, details, rating, total_view, author, thumbnail_url, others } =
    news;

  return (
    <div className="card w-full bg-base-100 shadow-sm rounded-2xl">
      <div className="card-body">
        {/* Author Info */}
        <div className="flex items-center gap-3 mb-3 justify-between bg-base-200 p-5 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={author.img}
              alt={author.name}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h2 className="font-semibold text-sm">{author.name}</h2>
              <p className="text-xs text-gray-500">
                {new Date(author.published_date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <FaRegBookmark size={24} />
            <IoMdShare size={24} />
          </div>
        </div>
        <figure>
          <img
            src={thumbnail_url}
            alt="news thumbnail"
            className="w-full h-52 object-cover"
          />
        </figure>

        {/* Title */}
        <h2 className="card-title text-lg font-semibold leading-snug mb-2">
          {title}
        </h2>

        {/* Details (short preview) */}
        <p className="text-sm text-gray-600">
          {details.slice(0, 160)}...
          <span className="text-blue-600 cursor-pointer font-medium">
            Read More
          </span>
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t mt-3">
          <div className="flex items-center gap-1 text-orange-500">
            {[...Array(rating.number)].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="ml-1 text-gray-700 font-medium">
              {rating.number}
            </span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <FaEye /> <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
