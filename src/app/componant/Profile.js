"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser, logout } from "../../redux/user/userdata";
import { FiLogOut, FiUser, FiChevronDown, FiX } from "react-icons/fi";

const Profile = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { email, status } = useSelector((state) => state.user);
  const dropdownRef = useRef(null);

  const [isLoading, setIsLoading] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    const handleRouteChange = () => {
      setProfileDropdown(false);
    };

    router.events?.on('routeChangeStart', handleRouteChange);
    return () => {
      router.events?.off('routeChangeStart', handleRouteChange);
    };
  }, [router]);

  // Fetch user data if idle
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUser());
    }
  }, [dispatch, status]);

  const handleLogout = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/user/logout", { method: "POST" });
      if (response.ok) {
        toast.success("Logout successful!");
        dispatch(logout());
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

  const toggleProfileDropdown = () => {
    setProfileDropdown(!profileDropdown);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {status === "loading" ? (
        <ClipLoader color="#ffffff" size={15} />
      ) : (
        <button
          onClick={toggleProfileDropdown}
          className="flex items-center gap-2 focus:outline-none"
          aria-label="Profile menu"
          aria-expanded={profileDropdown}
        >
          <Image
            src="/ma.png"
            width={30}
            height={40}
            alt="Profile"
            className="rounded-full cursor-pointer"
          />
          <FiChevronDown 
            className={`transition-transform ${profileDropdown ? 'rotate-180' : ''}`}
            size={16}
          />
        </button>
      )}

      {profileDropdown && (
        <div 
          className="absolute right-0 mt-2 w-60 bg-gray-800 text-white shadow-lg rounded-lg p-4 -z-50 flex flex-col items-center border border-gray-700"
          role="menu"
        >
          <div className="w-full flex justify-end">
            <button 
              onClick={() => setProfileDropdown(false)}
              className="text-gray-400 hover:text-white"
              aria-label="Close menu"
            >
              <FiX size={18} />
            </button>
          </div>
          
          <Image
            src="/ma.png"
            width={60}
            height={60}
            alt="Profile"
            className="rounded-full mb-3"
          />
          
          {email ? (
            <>
              <div className="flex items-center gap-2 mb-2">
                <FiUser className="text-gray-400" />
                <span className="break-all text-center">{email}</span>
              </div>
              
              <hr className="my-3 w-full border-gray-700" />
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 text-red-400 hover:text-red-300 font-medium text-sm py-2 px-4 rounded hover:bg-gray-700 transition-colors"
                disabled={isLoading}
                role="menuitem"
              >
                {isLoading ? (
                  <ClipLoader color="#ff0000" size={15} />
                ) : (
                  <>
                    <FiLogOut />
                    <span>Logout</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <p className="text-gray-400">Not Logged In</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;