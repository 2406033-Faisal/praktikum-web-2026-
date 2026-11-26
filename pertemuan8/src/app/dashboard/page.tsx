import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LogoutButton from "./LogoutButton";

async function DashboardContent() {
  const user = await getSession();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-3">
      <p className="text-gray-600">
        Selamat datang kembali! Halaman ini terproteksi dan hanya bisa diakses setelah login.
      </p>
      <div className="bg-blue-50 p-4 rounded-lg space-y-1 text-sm">
        <p><strong>ID Pengguna:</strong> {user.id}</p>
        <p><strong>Nama:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-800">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold">Dashboard Pengguna</h1>
          <LogoutButton />
        </div>

        <Suspense fallback={<p className="text-gray-500 text-sm">Memuat data pengguna...</p>}>
          <DashboardContent />
        </Suspense>
      </div>
    </div>
  );
}