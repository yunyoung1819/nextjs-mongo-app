"use client"

import { useRouter } from "next/navigation";

export default function DetailLink({ id }) {
  const router = useRouter();

  return (
      <button
        onClick={() => {
          router.push(`/detail/${id}`);
        }}
        style={{ marginLeft: 8, fontSize: 12 }}
        >
        이동
      </button>
  );
}