import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/session";
import LogoutButton from "../LogoutButton";

async function ProfileContent() {
  const user = await getSession();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-4">
      <div className="bg-gray-50 border rounded-lg p-4 space-y-2 text-sm">
        <p><strong>Nama Lengkap:</strong> {user.name}</p>
        <p><strong>NIM:</strong> {user.nim || "-"}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Hak Akses (Role):</strong> {user.role}</p>
      </div>

      <div className="pt-2">
        <Link
          href="/dashboard"
          className="inline-block bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700"
        >
          &larr; Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-800">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold">Profil Pengguna</h1>
          <LogoutButton />
        </div>

        <Suspense fallback={<p className="text-gray-500 text-sm">Memuat profil...</p>}>
          <ProfileContent />
        </Suspense>
      </div>
    </div>
  );
}