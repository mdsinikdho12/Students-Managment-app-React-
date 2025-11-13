React-এ সবসময় Data parent component থেকে child component এ Flow হয়। এজন্য parent থেকে child-এ props আকারে ডেটা পাঠাতে হয়।



কিন্তু অনেক সময় দেখা যায়, এক কম্পোনেন্ট থেকে আরেক কম্পোনেন্টে ডেটা পাঠাতে গেলে তাদের মধ্যে কোনো সরাসরি কোনো parent child Relationship থাকে না ,তখন আমাদের সেই দুই কম্পোনেন্টের common parent খুঁজে বের করে সেখানে state lifting করতে হয় মানে sate উপরে উঠাতে হয় ।



এই প্রসেস এ বারবার props আকারে ডেটা পাঠাতে গিয়ে “props drilling” সমস্যা তৈরি হয় ,অর্থাৎ ডেটা এমন কিছু কম্পোনেন্টের মধ্য দিয়ে যায় যেগুলোর ওই ডেটার আসলে কোন প্রোয়োজন নেই।



এই সমস্যার সমাধানের জন্য React নিয়ে আসে Context API, যার মাধ্যমে আমরা props drilling ছাড়াই ডেটা সরাসরি যেকোনো child component-এ পাঠাতে পারি। ফলে কোড আরও clean, readable এবং maintainable হয়ে যায়। 



এই প্রোজেক্টা এই Context api use করে বানানো 

এই প্রজেক্টে আমি ব্যবহার করেছি:

-⚛️ React.js – UI

-🎨 Tailwind CSS

-🔔 React Hot Toast

-☁️ Vercel



🔗 https://students-managment-app-react.vercel.app/

GitHub Repository 🔗 https://github.com/mdsinikdho12/Students-Managment-app-React-

ধন্যবাদ 🖤
