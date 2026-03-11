import { useLoaderData } from "react-router";
import { useParams } from "react-router";
import { addToStoreReadList } from "../../Utility/AddToDB";
import { addToStoreWishList } from "../../Utility/AddToDB";

export default function BookDetail() {
  const { bookId } = useParams();
  const id = parseInt(bookId);

  const data = useLoaderData();

  const book = data.find((book) => book.bookId === id);

  const handleMarkRead = (id) => {
    addToStoreReadList(id);
  };

  const handleWishList = (id) => {
    addToStoreWishList(id);
  };

  const {
    bookId: currentBookID,
    image,
    bookName,
    author,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = book;

  return (
    <div className="flex justify-between items-center flex-col gap-8 md:flex-row my-8">
      <div className="md:w-1/2 p-16 rounded-xl bg-[#13131310]">
        <img className="" src={image} alt="Book image" />
      </div>
      <div className="md:w-1/2 space-y-2">
        <h1 className="text-3xl font-bold">{bookName}</h1>
        <h3>By: {author}</h3>
        <h4 className="border-t-2 border-b-2 py-2">{category}</h4>
        <p className="text-sm text-gray-500">
          <span className="text-black font-bold">Review:</span> {review}
        </p>
        <div className="space-x-4 border-b-2 p-2">
          <span className="font-bold">Tag</span>
          {tags.map((tag, index) => (
            <button key={index} className="badge text-green-600">
              {tag}
            </button>
          ))}
        </div>
        <div className="flex">
          <div>
            <p>Number of Pages:</p>
            <p>Publisher:</p>
            <p>Year of Publishing:</p>
            <p>Rating:</p>
          </div>
          <div className="ml-8 font-bold">
            <p> {totalPages}</p>
            <p>{publisher}</p>
            <p> {yearOfPublishing}</p>
            <p>{rating}</p>
          </div>
        </div>
        <button
          onClick={() => handleMarkRead(bookId)}
          className="btn btn-outline btn-accent"
        >
          Read
        </button>
        <button
          onClick={() => handleWishList(bookId)}
          className="btn ml-4 btn-accent"
        >
          WishList
        </button>
      </div>
    </div>
  );
}
