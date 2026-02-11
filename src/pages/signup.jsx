import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function SignUp(props) {
  const users = props.users;
  const navigate = useNavigate();
  const setusers = props.setusers;
  const [newuname, setnewuname] = useState();
  const [newupass, setnewupass] = useState();
  const [newu2pass, setnewu2pass] = useState();

  function handlenewuname(e) {
    setnewuname(e.target.value);
  }
  function handlenewupass(e) {
    setnewupass(e.target.value);
  }
  function handlenewu2pass(e) {
    setnewu2pass(e.target.value);
  }

  function adduser() {
    setusers([...users, { username: newuname, password: newupass }]);
    navigate("/");
  }

  return (
    <>
      <div className="bg-black p-10 ">
        <div className="bg-[#EFEFEF] p-10 border  rounded-md">
          <h1 className="text-3xl font-medium">Hey Hi!</h1>
          <p className="m-2">Sign Up Here :)</p>

          <div className="flex flex-col gap-2 my-2">
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Username"
              onChange={handlenewuname}
            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Password"
              onChange={handlenewupass}
            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Confirm Password"
              onChange={handlenewu2pass}
            />

            <button
              className="bg-[#FCA201] border-black border rounded-md w-24 p-1 "
              onClick={adduser}
            >
              SignUp
            </button>
            <p>
              already Having an Account?
              <Link to="/" className="underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default SignUp;
