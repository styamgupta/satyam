"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser, logout } from "../../redux/user/userdata";

const Profile = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { email, status } = useSelector((state) => state.user);

  const [isLoading, setIsLoading] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUser()); // ✅ API Call Redux Se
    }
  }, [dispatch, status]);

  const handleLogout = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/user/logout", { method: "POST" });
      if (response.ok) {
        toast.success("Logout successful!");
        dispatch(logout()); // ✅ Redux State Clear
        setProfileDropdown(false);
        router.push("/login");
      } else {
        toast.error("Logout failed.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {status === "loading" ? (
        <ClipLoader color="#ffffff" size={15} />
      ) : (
        <Image
          onClick={() => setProfileDropdown(!profileDropdown)}
          src="/ma.png"
          width={30}
          height={40}
          alt="Profile image"
          className="rounded-full cursor-pointer"
        />
      )}

      {profileDropdown && (
        <div className="absolute right-0 mt-12 w-60 bg-black text-white shadow-lg rounded-lg p-4 z-50 flex flex-col items-center">
          <Image
            src="/ma.png"
            width={50}
            height={50}
            alt="Profile image"
            className="rounded-full cursor-pointer"
          />
          {email ? (
            <>
              <span className="break-all">{email}</span>
              <hr className="my-2 w-full" />
              <button
                onClick={handleLogout}
                className="w-full text-red-500 hover:text-red-700 font-semibold text-sm"
                disabled={isLoading}
              >
                {isLoading ? <ClipLoader color="#ff0000" size={15} /> : "Logout"}
              </button>
            </>
          ) : (
            <p>Not Logged In</p>
          )}
        </div>
      )}
    </>
  );
};

export default Profile;
