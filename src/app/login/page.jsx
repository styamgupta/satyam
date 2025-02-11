"use client"
import { useEffect,Suspense } from "react";
import { useSearchParams } from "next/navigation"; // Next.js ke liye
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthForm from "../componant/AuthForm";

const Login = () => {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check karein ki search params mein 'msg' hai ya nahi
    const msg = searchParams.get("msg");

    if (msg) {
      toast.warn("Please Login First");
    }
    // Aur bhi messages ke liye conditions add kar sakte hain
  }, [searchParams]);

  return (
    <>
        <Suspense fallback={<div>Loading...</div>}>

      <AuthForm type="login" />
      </Suspense>

    </>
  );
};

export default Login;