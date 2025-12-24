"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export const ImageWithRedirect = () => {
  const router = useRouter();

  return (
    <Image
      alt="Pegasus Airlines"
      height={24}
      onClick={() => {
        router.push("/");
      }}
      src="/logo-pegasus.svg"
      style={{ height: "24px", objectFit: "contain", width: "130px" }}
      width={130}
    />
  );
};
