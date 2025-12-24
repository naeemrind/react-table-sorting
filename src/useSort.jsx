import { useState } from "react";

const useSort = (data) => {
  const [key, setKey] = useState("name");
  const [asc, setAsc] = useState(true);

  const sort = (k) => {
    setAsc(k === key ? !asc : true);
    setKey(k);
  };

  const sorted = [...data].sort((a, b) => {
    if (key === "name")
      return asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    if (key === "amount")
      return asc ? a.amount - b.amount : b.amount - a.amount;

    return asc
      ? new Date(a.date) - new Date(b.date)
      : new Date(b.date) - new Date(a.date);
  });

  //
  //
  return { sorted, sort, key, asc };
};

export default useSort;
