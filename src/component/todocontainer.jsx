import Addtodo from "./addtodo";
import Todolst from "./todolst";
import { useState } from "react";

function TodoContainer() {
     const [arr, setarr] = useState([
    {
      id: "1",
      Act: "Woke Up @06:00am",
    },
    {
      id: "2",
      Act: "Woke Up @06:00am",
    },
    {
      id: "3",
      Act: "Woke Up @06:00am",
    },
    {
      id: "4",
      Act: "Woke Up @06:00am",
    },
  ]);
  return (
    <>
      <div>
        <div className="flex gap-5 flex-wrap">
          <Addtodo  arr={arr} setarr={setarr}/>
          <Todolst arr={arr} setarr={setarr}/>
        </div>
      </div>
    </>
  );
}
export default TodoContainer;
