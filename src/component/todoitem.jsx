function Todoitem(props) {

    const arr=props.arr
    const setarr=props.setarr

    const del=(clicked)=>{
       var temp=arr.filter(function(item){
        if(item.id===clicked){
            return false
        }else{
             return true
        }

       })
       setarr(temp)
    }
  return (
    <>
      <div className="flex justify-between">
        <p>
          {props.index + 1}.{props.item.Act}
        </p>
        <button className="text-red-500" onClick={()=>{del(props.id)}}>delete</button>
      </div>
    </>
  );
}
export default Todoitem;
