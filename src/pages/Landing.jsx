import { useLocation } from "react-router-dom";
import Header from "../component/header";
import Card from "../component/card";
import TodoContainer from "../component/todocontainer";
function Landing() {
  const name = useLocation();
  return (
    <>
      
      <div className="bg-black p-16">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          <Header name={name.state.user}/>
          <div className="flex flex-wrap justify-between gap-7 my-5">
            <Card bgclr="#8272DA" title="23°C" para="Chennai" />
            <Card bgclr="#FD6663" title="09 Febraury" para="12:10"></Card>
            <Card bgclr="#FCA201" title="Build Using" para="React" />
          </div>

          <TodoContainer />
        </div>
      </div>
    </>
  );
}
export default Landing;
