import { toast } from "react-toastify";

const getStoreReadList = () => {
  const storedListSt = localStorage.getItem("read-list");
  if (storedListSt) {
    const storedList = JSON.parse(storedListSt);
    return storedList;
  } else {
    return [];
  }
};
const addToStoreReadList = (id) => {
  const storeList = getStoreReadList();
  if (storeList.includes(id)) {
    console.log(id, "Alrady exists in the read list");
    toast.error("Already exists in the read list!");
  } else {
    storeList.push(id);
    const storedListStr = JSON.stringify(storeList);
    localStorage.setItem("read-list", storedListStr);
  }
};

const getStoreWishList = () => {
  const storedListStr = localStorage.getItem("wish-list");
  if (storedListStr) {
    const storedList = JSON.parse(storedListStr);
    return storedList;
  } else {
    return [];
  }
};

const addToStoreWishList = (id) => {
  const storedList = getStoreWishList();
  if (storedList.includes(id)) {
    console.log(id, "Alrady exists in the Wish List");
  } else {
    storedList.push(id);
    const storedListStr = JSON.stringify(storedList);
    localStorage.setItem("wish-list", storedListStr);
    toast.success("Book added to Wish List!");
  }
};
export {
  addToStoreReadList,
  addToStoreWishList,
  getStoreReadList,
  getStoreWishList,
};
