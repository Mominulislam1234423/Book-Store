import Books from "../../../../Assets/books.jpg";
export default function Banner() {
  return (
    <div className="my-4 bg-[#13131310] rounded-xl space-y-4 p-8 text-center lg:flex md:flex justify-between items-center">
      <div className="lg:text-left md:text-left">
        <h1 className="text-3xl font-bold">
          Books to freshen up <br /> your bookshelf
        </h1>
        <button className="btn bg-[#23BE0A] text-white font-bold mt-2">
          View The List
        </button>
      </div>
      <div className="flex justify-center">
        <img
          className="w-[300px] rounded-xl"
          src={Books}
          alt="A collection of books"
        />
      </div>
    </div>
  );
}
