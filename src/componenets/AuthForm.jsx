import { Eye, EyeClosed, Lock, LockOpen, Mail, User } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

export default function AuthForm() {
  const [passwordShown, setPasswordShown] = useState(false);
  const type = useSelector((state) => state.modal.authType);
  const [authType, setAuthType] = useState(type);

  return (
    <>
      {authType === "signin" ? (
        <div className="flex flex-col px-[1em] pb-[2em] gap-[1em] w-[20em]">
          <h1 className="flex flex-row justify-center w-full text-[2em]">
            Sign In
          </h1>
          <form action="" className=" text-[0.6em] flex flex-col gap-[1em]">
            <div className="flex flex-row border-2 border-current">
              <div className="flex flex-col justify-center items-center pl-[0.4em]">
                <User />
              </div>
              <input
                type="text"
                placeholder="Username"
                className="outline-none p-[0.5em] w-full"
              />
            </div>
            <div className="flex flex-row border-2 border-current">
              <div className="flex flex-col justify-center items-center pl-[0.4em]">
                <Lock />
              </div>
              <input
                type={`${passwordShown ? "text" : "password"}`}
                placeholder="Password"
                className="outline-none p-[0.5em] w-full"
              />
              <button
                type="button"
                onClick={() => {
                  setPasswordShown((prev) => !prev);
                }}
                className="p-[0.5em]"
              >
                {passwordShown ? <Eye /> : <EyeClosed />}
              </button>
            </div>
            <div className="flex flex-row items-center gap-[1em]">
              <button
                type="submit"
                className="w-[40%] bg-primary text-secondary text-[1em] p-[0.5em]"
              >
                SIGN IN
              </button>
              <p>
                Don't have an Account?{" "}
                <button
                  type="button"
                  className="text-current/70 underline hover:text-current cursor-pointer"
                  onClick={() => setAuthType("signup")}
                >
                  Sign Up
                </button>
              </p>
            </div>
          </form>
        </div>
      ) : null}
      {authType === "signup" ? (
        <div className="flex flex-col px-[1em] pb-[2em] gap-[1em] w-[20em]">
          <h1 className="flex flex-row justify-center w-full text-[2em]">
            Sign Up
          </h1>
          <form action="" className=" text-[0.6em] flex flex-col gap-[1em]">
            <div>
              <div className="flex flex-row border-2 border-current">
                <div className="flex flex-col justify-center items-center pl-[0.4em]">
                  <Mail />
                </div>
                <input
                  type="text"
                  placeholder="Your Email."
                  className="outline-none p-[0.5em] w-full"
                />
              </div>
            </div>
            <div className="flex flex-row border-2 border-current">
              <div className="flex flex-col justify-center items-center pl-[0.4em]">
                <User />
              </div>
              <input
                type="text"
                placeholder="Give a Username."
                className="outline-none p-[0.5em] w-full"
              />
            </div>

            <div className="flex flex-row border-2 border-current">
              <div className="flex flex-col justify-center items-center pl-[0.4em]">
                <LockOpen />
              </div>
              <input
                type={`${passwordShown ? "text" : "password"}`}
                placeholder="Password"
                className="outline-none p-[0.5em] w-full"
              />
              <button
                type="button"
                onClick={() => {
                  setPasswordShown((prev) => !prev);
                }}
                className="p-[0.5em]"
              >
                {passwordShown ? <Eye /> : <EyeClosed />}
              </button>
            </div>
            <div className="flex flex-row border-2 border-current">
              <div className="flex flex-col justify-center items-center pl-[0.4em]">
                <Lock />
              </div>
              <input
                type={`${passwordShown ? "text" : "password"}`}
                placeholder="Confirm Password"
                className="outline-none p-[0.5em] w-full"
              />
              <button
                type="button"
                onClick={() => {
                  setPasswordShown((prev) => !prev);
                }}
                className="p-[0.5em]"
              >
                {passwordShown ? <Eye /> : <EyeClosed />}
              </button>
            </div>
            <div className="flex flex-row items-center gap-[1em]">
              <button
                type="submit"
                className="w-[40%] bg-primary text-secondary text-[1em] p-[0.5em]"
              >
                SIGN UP
              </button>
              <p>
                Already have an Account?{" "}
                <button
                  type="button"
                  className="text-current/70 underline hover:text-current cursor-pointer"
                  onClick={() => setAuthType("signin")}
                >
                  Sign In
                </button>
              </p>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
