# Rabby's Daily Report v3.1 — Android OCR integration source

এই build-এ v3.0 fresh source-এর সঙ্গে Offline OCR TypeScript bridge, React UI button এবং Android `MainActivity` plugin registration যুক্ত করা হয়েছে। এটি v2.2 ZIP থেকে merge করা হয়নি।

## যুক্ত হয়েছে
- Next.js + React QC report interface
- A–O defect code এবং নির্দিষ্ট color mapping
- Roman/Arabic count parser; frequency ও quantity আলাদা
- ছবি তোলা/গ্যালারি থেকে নেওয়া
- Android native OfflineOcr plugin bridge ও OCR button
- OCR result editable text হিসেবে আসে; Confirm না করলে report save হবে না
- Device-local history, Print/Save PDF, CSV export

## Android build করতে যা লাগবে
এই ZIP-এ সম্পূর্ণ generated Android Gradle wrapper/SDK project নেই। Build করার জন্য Android Studio, Android SDK, JDK 17+, Node.js 20+ এবং network connection দিয়ে dependency install প্রয়োজন।

1. `npm install`
2. `npx cap add android` (প্রথমবার Android platform তৈরি করতে)
3. Capacitor-generated `android/app/src/main/java/com/rabby/dailyreport/` package-এ `OfflineOcrPlugin.kt` এবং `MainActivity.kt` রাখুন। Package namespace `com.rabby.dailyreport`-এর সঙ্গে মিলিয়ে নিন।
4. `android/app/build.gradle` dependencies-এ `implementation 'com.google.mlkit:text-recognition:16.0.1'` যোগ করুন। `google()` repository এবং minSdk 23+ নিশ্চিত করুন।
5. `npx cap sync android`
6. Android Studio-তে `android` folder খুলে Gradle sync করে APK build করুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- এই পরিবেশে `npm install` network timeout হয়েছে; তাই Next.js compile, Gradle compile বা APK build সফল হয়েছে বলে দাবি করা হচ্ছে না।
- OCR হলো ML Kit-এর general Latin text recognition; handwriting নিখুঁতভাবে পড়ার নিশ্চয়তা নেই। বাংলা handwriting recognition নেই।
- OCR result সবসময় user review করতে হবে। ভুল হলে edit করে তারপর confirmation দিতে হবে।
- PDF export বর্তমানে Android/browser print dialog ব্যবহার করে; native PDF file writer এখনো যুক্ত হয়নি।
- History localStorage-এ থাকে; app data clear/uninstall করলে মুছে যেতে পারে।
- Offline OCR model bundled dependency; প্রথম build-এ Gradle internet থেকে dependency নামাবে। Install হওয়ার পর model ব্যবহার offline হওয়ার কথা, তবে airplane-mode device test বাকি।

## Data
Report data device-local রাখার জন্য তৈরি। নিরাপত্তার জন্য নিয়মিত PDF/CSV export করে রাখুন।
