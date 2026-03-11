import { Link } from "react-router";

export default function Book({ book }) {
  const { bookId, bookName, image, author, rating, tags, category } = book;
  return (
    <Link to={`/books/${bookId}`}>
      <div className="p-4 border rounded-xl">
        <figure className=" flex justify-center bg-[#F3F3F3] py-8 rounded-xl">
          <img className="w-[124px]" src={image} alt="Shoes" />
        </figure>
        <div className="mt-4 space-y-4">
          <div className="space-x-4">
            {tags.map((tag, index) => (
              <button key={index} className="badge text-green-600">
                {tag}
              </button>
            ))}
          </div>
          <h2 className="card-title">{bookName}</h2>
          <p className="text-sm">{author}</p>
          <div className="card-actions flex justify-between ">
            <div className="badge badge-outline">{category}</div>
            <p>{rating}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
