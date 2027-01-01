# AI хичээл

Монгол хэлээр AI заадаг хичээлийн сайт. Next.js, TypeScript, Tailwind CSS.

```bash
npm install
npm run dev
```

- Курс, хичээл: `src/data/courses.ts`
- Өнгө, хэв маяг: `src/app/globals.css`

`main` салбарт оруулахад GitHub Pages дээр автоматаар гарна
(ажил бүтсэн сайтыг `gh-pages` салбарт оруулна, Pages түүнээс уншина).

Төлбөртэй хичээлийн агуулгыг энд бүү оруулаарай. QPay болон нэвтрэх хэсэг
холбогдоход серверээс өгнө.

## Бүртгэл (Firebase)

Бүртгэл, үзсэн хичээлийг Firebase Authentication болон Firestore-д хадгална.
`src/data/firebase-config.ts` дахь `live`-ийг `null` болговол сайт бүртгэлгүй ажиллана.

1. Firebase төсөл үүсгээд Authentication → Email/Password-ыг асаана.
2. Firestore Database үүсгээд Rules хэсэгт `firestore.rules`-ийг хуулна.
3. Web app нэмээд өгсөн тохиргоог `src/data/firebase-config.ts`-д оруулна.
4. Authentication → Settings → Authorized domains-д сайтын домэйнийг нэмнэ.

Жинхэнэ төсөлгүйгээр турших:

```bash
npx firebase-tools emulators:start --project demo-ai-hicheel
NEXT_PUBLIC_FIREBASE_EMULATORS=1 npm run dev
```
