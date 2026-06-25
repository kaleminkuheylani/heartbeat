import Image from "next/image";
import RegisterPage from "./register/page";
import { Toast } from "radix-ui";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <div className="flex flex-col flex-1  bg-zinc-50 font-sans dark:bg-black">

      <RegisterPage />
    </div>
  );
}
