import { useState } from "react";

function Addtodo(props) {
  const arr=props.arr
  const setarr=props.setarr
  const [inp,setinp]=useState()

  const inpch=(e)=>{
    setinp(e.target.value)
  }
const addlst=()=>{
  setarr([...arr,{id:arr.length+1,Act:inp}])
  setinp("")
}
  


  return (
    <>
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-medium">Manage Activity</h1>
        <div>
          <input
          onChange={inpch}
          value={inp}
            type="text"
            className="border border-black bg-transparent p-1"
            placeholder="Next  activity? "
          />
          <button onClick={addlst} className="bg-black text-white p-1 border border-black">
            Add
          </button>
        </div>
      </div>
    </>
  );
}
export default Addtodo;
