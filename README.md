# বাজার দর (BazarDor)

বাংলাদেশের নিত্যপ্রয়োজনীয় পণ্যের বাজারদর এক নজরে দেখার জন্য তৈরি একটি বাংলা-ভিত্তিক ওয়েব অ্যাপ। পণ্যের বর্তমান দাম, দামের পরিবর্তন এবং বিভিন্ন বাজারের মূল্যতথ্য সহজে খুঁজে পেতে BazarDor সহায়তা করে।

## 🔗 প্রজেক্ট লিংক

- **GitHub Repository:** [ShuayebProgrammingLife/Bazar_Dor](https://github.com/ShuayebProgrammingLife/Bazar_Dor)
- **Live Demo-01:** [লাইভ সাইট দেখুন](https://bazar-dor-rosy.vercel.app)
- **Live Demo-02:** [লাইভ সাইট দেখুন](https://bazar-dor1.netlify.app)

## ✨ মূল ফিচার

1. **দৈনিক পণ্যের দাম:** চাল, ডাল, তেল, সবজি, মাছসহ নিত্যপ্রয়োজনীয় পণ্যের বর্তমান দাম দেখুন।
2. **দাম বাড়া-কমার তালিকা:** গতকালের তুলনায় যেসব পণ্যের দাম বেড়েছে বা কমেছে, সেগুলোর শীর্ষ তালিকা দেখুন।
3. **ক্যাটাগরি অনুযায়ী ব্রাউজ:** পণ্যকে ক্যাটাগরিতে ভাগ করে সহজে নির্দিষ্ট ধরনের পণ্য খুঁজুন।
4. **পণ্যের বিস্তারিত মূল্যতথ্য:** প্রতিটি পণ্যের বিস্তারিত পেজে আজ, গতকাল, গত সপ্তাহ ও গত মাসের দাম এবং বাজারভিত্তিক মূল্য দেখুন।
5. **বাংলা-উপযোগী অভিজ্ঞতা:** বাংলা নাম, সংখ্যা, একক ও ইন্টারফেসের মাধ্যমে তথ্য সহজে পড়ুন।

## 🛠️ ব্যবহৃত প্রযুক্তি

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Lucide React](https://lucide.dev/) — আইকন
- [React Hot Toast](https://react-hot-toast.com/) — নোটিফিকেশন
- [BetterAuth](https://www.better-auth.com/) — ইমেইল/পাসওয়ার্ড ও সোসিয়াল লগইন
- [MongoDB](https://www.mongodb.com/) — ব্যবহারকারী ও সেশন ডেটাবেস

## 🔐 Authentication setup

1. `.env.example` ফাইলটি `.env.local` নামে কপি করুন।
2. MongoDB Atlas বা স্থানীয় MongoDB-এর connection string `MONGODB_URI`-তে দিন।
3. কমপক্ষে ৩২ χαρακ্টারের random string দিয়ে `BETTER_AUTH_SECRET` সেট করুন।
4. Google এবং GitHub OAuth app-এর credentials environment variable-এ দিন।

```env
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=replace-with-a-long-random-secret
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bazar_dor

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

Local OAuth callback URLs:

- Google: `http://localhost:3000/api/auth/callback/google`
- GitHub: `http://localhost:3000/api/auth/callback/github`

Production deployment-এ callback URL-এর origin production URL দিয়ে পরিবর্তন করুন।

## 🚀 লোকাল মেশিনে চালানো

প্রয়োজন: Node.js এবং npm।

```bash
git clone https://github.com/ShuayebProgrammingLife/Bazar_Dor.git
cd bazar-dor
npm install
npm run dev
```

এরপর ব্রাউজারে [http://localhost:3000](http://localhost:3000) খুলুন।

## 📜 উপলভ্য স্ক্রিপ্ট

```bash
npm run dev    # ডেভেলপমেন্ট সার্ভার চালু
npm run build  # প্রোডাকশন বিল্ড তৈরি
npm run start  # প্রোডাকশন সার্ভার চালু
npm run lint   # ESLint চালান
```
