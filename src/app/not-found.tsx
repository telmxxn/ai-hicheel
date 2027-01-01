import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell grid min-h-[70svh] content-center justify-items-start gap-5 pt-28">
      <h1 className="text-display">Хуудас олдсонгүй</h1>
      <p className="text-ash">Хаяг буруу эсвэл хуудас зөөгдсөн байж магадгүй.</p>
      <Link href="/" className="pill">
        Нүүр хуудас руу буцах
      </Link>
    </div>
  );
}
