"use client";

import Ballpit from "@/components/Ballpit";
import WeddingCountdown from "@/components/WeddingCountdown";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [guestName, setGuestName] = useState("");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem("guestName");

    if (savedName) {
      setGuestName(savedName);
    }

    setIsReady(true);
  }, []);

  useEffect(() => {
    if (guestName) {
      document.title = `دعوة فرح ${guestName}`;
    } else {
      document.title = "دعوة الفرح";
    }
  }, [guestName]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) return;

    localStorage.setItem("guestName", cleanName);
    setGuestName(cleanName);
  }

  function resetName() {
    localStorage.removeItem("guestName");
    setGuestName("");
    setName("");
  }

  if (!isReady) {
    return null;
  }

  if (!guestName) {
    return (
      <div className="flex min-h-screen flex-col justify-start bg-[#ECE7DA] p-5 font-sans dark:bg-black">
        <div className="flex min-h-[calc(100vh-40px)] w-full flex-col items-center justify-center rounded-lg border-2 border-[#C9A227] bg-[#eae3d2] p-5 dark:bg-gray-800">
          <form onSubmit={handleSubmit} className="w-full max-w-md text-center">
            <h1 className="mb-5 rakkas-regular border-b-2 border-[#C9A227] pb-4 text-center text-4xl font-bold text-[#C9A227]">
              أهلاً وسهلاً بك
            </h1>

            <p className="mb-6 rakkas-regular text-lg text-zinc-700">
              اكتب اسمك يا غالي عشان تظهرلك الدعوة باسمك
            </p>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اكتب اسمك هنا"
              className="mb-5 w-full rounded-xl border border-[#C9A227] bg-white px-4 py-3 text-center text-lg text-zinc-800 outline-none focus:ring-2 focus:ring-[#C9A227]"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-[#C9A227] px-6 py-3 text-lg font-bold text-white transition hover:bg-[#b08b1f]"
            >
              دخول الدعوة
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-start bg-[#ECE7DA] p-5 font-sans dark:bg-black">
      <div className="flex min-h-[calc(100vh-40px)] w-full flex-col items-center justify-center rounded-lg border-2 border-[#C9A227] bg-[#eae3d2] p-5 text-center dark:bg-gray-800">
        <h1 className="text-4xl font-bold text-[#503900]">
          أهلآ و سهلآ يا {guestName}
        </h1>

        <div className="gold-double-lines mt-4">
          <span></span>
          <span></span>
        </div>

        <h2 className="mt-8 text-xl mb-3  text-zinc-800">
          أنت مدعو لحضور حفل زفاف
        </h2>

        <div className="flex rounded-lg border-2 overflow-hidden border-[#C9A227] ">
          <Image
            src="/Photo1.jpeg"
            alt="Wedding Image"
            width={300}
            height={200}
          />
        </div>

        <h2 className="mt-8 text-3xl mb-3 font-bold text-zinc-800">
          أحمد عبدالرحيم ريحان <span className="mx-2 md:mx-10"> & </span> ش محمد
          مصطفي{" "}
        </h2>

        <button
          onClick={resetName}
          className="mt-10 rounded-xl border border-[#C9A227] px-5 py-2 text-sm text-[#8A6A12] transition hover:bg-[#C9A227] hover:text-white"
        >
          تغيير الاسم
        </button>
      </div>

      {/* Page 2 */}
      <div className="flex my-5 min-h-[calc(100vh-40px)] w-full flex-col items-center justify-center rounded-lg border-2 border-[#C9A227] bg-[#eae3d2] p-5 text-center dark:bg-gray-800">
        <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#C9A227]/50 bg-[#ECE7DA] sm:max-w-[420px] touch-none select-none">
          <Ballpit
            className="absolute inset-0 h-full w-full"
            count={50}
            gravity={0.5}
            friction={0.9975}
            wallBounce={0.95}
            followCursor
            colors={["#C9A227", "#FFD700", "#8A6A12", "#ffffff"]}
          />
        </div>
        <WeddingCountdown targetDate="2026-07-09T19:00:00" />
      </div>
    </div>
  );
}
