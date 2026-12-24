import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>EventPass – Hệ thống quản lý sự kiện và hội thảo</h1>
      <Link href="/login">Đăng nhập</Link>
    </main>
  );
}
