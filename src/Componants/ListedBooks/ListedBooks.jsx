import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoreReadList, getStoreWishList } from "../../Utility/AddToDB";
import Book from "../Home/Books/Book";

export default function ListedBooks() {
  const [wishList, setWishList] = useState([]);
  const [readList, setReadList] = useState([]);
  const allBooks = useLoaderData();

  useEffect(() => {
    const storedReadList = getStoreReadList();
    const storedWishList = getStoreWishList();
    const storedReadListInt = storedReadList.map((id) => parseInt(id));
    const storedWishListInt = storedWishList.map((id) => parseInt(id));

    const readbookList = allBooks.filter((book) =>
      storedReadListInt.includes(book.bookId)
    );
    const wishBookList = allBooks.filter((book) =>
      storedWishListInt.includes(book.bookId)
    );

    setReadList(readbookList);
    setWishList(wishBookList);
  }, []);

  return (
    <div>
      <h3 className="text-3xl my-8">Listed Books</h3>
      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2 className="text-3xl">Books I read: {readList.length}</h2>
          {readList.map((book) => (
            <Book book={book}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2 className="text-3xl"></h2>
          <h2 className="text-3xl">My wish list {wishList.length}</h2>
          {wishList.map((book) => (
            <Book book={book}></Book>
          ))}
        </TabPanel>
      </Tabs>
    </div>
  );
}
