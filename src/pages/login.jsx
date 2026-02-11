import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login(props) {
  const users = props.users;
  const navigate = useNavigate();

  const [ename, setename] = useState();
  const [epass, setepass] = useState();
  const [ruser, setruser] = useState(true);

  function handleuname(e) {
    setename(e.target.value);
  }
  function handlepass(e) {
    setepass(e.target.value);
  }

  function checkuser() {
    var userfound = false;
    console.log(users);

    users.forEach((item) => {
      if (item.username === ename && item.password === epass) {
        userfound = true;
        navigate("/landing" ,{state:{user:ename}});
      }
    });
    if (userfound === false) {
      setruser(false);
    }
  }
  return (
    <>
      <div className="bg-black p-10 ">
        <div className="bg-[#EFEFEF] p-10 border  rounded-md">
          <h1 className="text-3xl font-medium">Hey Hi!</h1>
          {ruser ? (
            <p className="m-2">I help You to Manage your Activity</p>
          ) : (
            <p className="m-2 text-red-500 ">Please Sign Up before you login</p>
          )}

          <div className="flex flex-col gap-2 my-2">
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Username"
              onChange={handleuname}
            />
            <input
              type="password"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="Password"
              onChange={handlepass}
            />

            <button
              className="bg-[#FCA201] border-black border rounded-md w-24 p-1 "
              onClick={checkuser}
            >
              Login
            </button>
            <p>
              Dont You have an Account?
              <Link to="/signup" className="underline">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default Login;
