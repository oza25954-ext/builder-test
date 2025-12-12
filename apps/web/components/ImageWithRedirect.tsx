"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export const ImageWithRedirect = () => {
  const router = useRouter();

  return (
    <Image
      src="/logo-pegasus.svg"
      alt="Pegasus Airlines"
      width={130}
      height={24}
      style={{ height: "24px", width: "130px", objectFit: "contain" }}
      onClick={() => {
        router.push("/");
      }}
    />
  );
};
