import { useState } from "react";
import Todoitem from "./todoitem";
function Todolst(props) {

    const arr=props.arr
    const setarr=props.setarr
 
  return (
    <>
      <div className="bg-[#BDB4EA] p-2 border rounded-md grow">
        <h1 className="text-2xl font-medium">Today's Activity</h1>
        {arr.length==0?<p>You Haven't Added Anything</p>:""}
        { 
            arr.map(function(item,index){
              return  <Todoitem item={item} id={item.id} index={index} arr={arr} setarr={setarr}/>
            })
        }
      </div>
    </>
  );
}

export default Todolst;
