/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Book, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Search,
  BookOpen,
  ArrowRight,
  Globe
} from 'lucide-react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
type Language = 'en' | 'hinglish' | 'bn';

interface ChapterContent {
  title: string;
  content: string;
}

interface Chapter {
  id: string;
  translations: Record<Language, ChapterContent>;
}

// --- Content ---
const CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    translations: {
      en: {
        title: 'Prastavana (Introduction)',
        content: `
# Khumel Puran: An Ancient Legacy

The Khumel Puran is a sacred text that chronicles the origins, wisdom, and spiritual journey of the Khumel people. Passed down through generations, it serves as a guiding light for those seeking truth and inner peace.

> "In the silence of the heart, the whispers of the ancients become the roar of the future."

This digital edition aims to preserve this timeless wisdom for the modern age, allowing seekers from all walks of life to immerse themselves in the profound teachings of the Khumel tradition.
        `
      },
      hinglish: {
        title: 'प्रस्तावना (परिचय)',
        content: `
# खुमेल पुराण: एक प्राचीन विरासत

खुमेल पुराण एक पवित्र ग्रंथ है जो खुमेल लोगों की उत्पत्ति, ज्ञान और आध्यात्मिक यात्रा का वर्णन करता है। पीढ़ियों से चला आ रहा यह ग्रंथ सत्य और आंतरिक शांति की खोज करने वालों के लिए एक मार्गदर्शक प्रकाश के रूप में कार्य करता है।

> "हृदय के मौন में, पूर्वजों की फुसफुसाहट भविष्य की गर्जना बन जाती है।"

यह डिजिटल संस्करण इस कालातीत ज्ञान को आधुनिक युग के लिए संरक्षित करने का लक्ष्य रखता है, जिससे सभी क्षेत्रों के साधक खुमेल परंपरा की गहन शिक्षाओं में खुद को डुবো सकें।
        `
      },
      bn: {
        title: 'প্রস্তাবনা (ভূমিকা)',
        content: `
# খুমেল পুরাণ: একটি প্রাচীন ঐতিহ্য

খুমেল পুরাণ একটি পবিত্র গ্রন্থ যা খুমেল মানুষের উৎপত্তি, জ্ঞান এবং আধ্যাত্মিক যাত্রার বিবরণ দেয়। প্রজন্মের পর প্রজন্ম ধরে চলে আসা এই গ্রন্থটি সত্য এবং অভ্যন্তরীণ শান্তির সন্ধানকারীদের জন্য একটি পথপ্রদর্শক আলো হিসেবে কাজ করে।

> "হৃদয়ের নীরবতায়, পূর্বপুরুষদের ফিসফিসানি ভবিষ্যতের গর্জন হয়ে ওঠে।"

এই ডিজিটাল সংস্করণটি আধুনিক যুগের জন্য এই কালজয়ী জ্ঞানকে সংরক্ষণ করার লক্ষ্য রাখে, যাতে জীবনের সকল স্তরের সন্ধানকারীরা খুমেল ঐতিহ্যের গভীর শিক্ষায় নিজেদের নিমজ্জিত করতে পারে।
        `
      }
    }
  },
  {
    id: 'ch1',
    translations: {
      en: {
        title: "Divine Beginnings and the Miracle of 'Yaibung'",
        content: `
# Divine Beginnings and the Miracle of 'Yaibung'

### The Lineage from Arjuna and Dattamani's Renunciation
The sacred chronicle of the Khumal Puran opens with roots tracing back to the epic age of the Mahabharata. The renowned Pandava warrior Arjuna, during his exile, arrived in the ancient kingdom of Manipur (Kangleipak) and wed Princess Chitrangada, daughter of King Chitravahana. From their union was born Babruvahana (also called Vabru Vahana), who later succeeded to the throne and ruled wisely. Babruvahana's son was Dattamani, born to Queen Sabitri—a prince of exceptional piety from his earliest days.

Dattamani's heart overflowed with devotion to the divine even in youth. Upon ascending the throne after his father's passing, he found no joy in royal power or worldly attachments. Yearning for spiritual liberation, he resolved to renounce the kingdom and retire to the forest for rigorous tapas (penance). Before departing, he entrusted the entire realm to his loyal and capable minister, Phaiju Mahendra, with full authority to govern in his stead. This act of selfless renunciation exemplified the ideal of dharma over dominion.

In the seclusion of the forest, Dattamani married Jutheswari, a virtuous woman who shared his spiritual aspirations. To them was born a son: Atia Guru (also revered as Likla Khomba), destined to become the progenitor of the illustrious Khumal lineage.

### The Divine Education of Atia Guru and the Miracle of the 'Yaibung'
Atia Guru was no ordinary child; from infancy, he displayed signs of extraordinary grace. Mahadev (Lord Shiva) himself appeared to him in visions, personally instructing the boy in the profound arts of warfare, meditation, yoga, and the secrets of the cosmos. Yet the most transformative moment came through the benevolence of Lord Vishnu, the preserver of the universe.

One day, young Atia Guru ventured into the forest to gather chhan grass (a type of reed used for thatching and rituals). He labored diligently, cutting and piling the grass, but fatigue overcame him, and he left the bundles behind to return home. The next morning, upon returning, he was astonished: the severed grass had miraculously revived, standing upright and vibrant as if never cut. Intrigued by this wonder, Atia Guru concealed himself to observe.

He witnessed a crow descending—none other than an incarnation of Lord Vishnu in disguise. The crow played upon a small, enchanted drum, its rhythmic beats infusing life back into the grass. Recognizing the divine intervention, Atia Guru swiftly cast a net and captured the crow. To secure its release, the crow bestowed upon him the very drum: the sacred 'yaibung'—a compact, magical instrument imbued with cosmic power.

### The Founding of the Kingdom Through the Power of 'Yaibung'
The yaibung was no mere object; it was a vessel of divine shakti. By playing it with pure intent, Atia Guru could manifest any righteous desire instantaneously. Guided by humility and devotion, he employed its powers for creation rather than conquest:
* He summoned forth a vast, fertile kingdom adorned with lush fields, majestic palaces, and sacred groves.
* An army of devoted ministers, brave warriors, and loyal servants appeared to serve and protect the realm.
* Immense wealth, bountiful harvests, and enduring prosperity flowed to the people, ensuring harmony and abundance.

This new kingdom rose as a beacon of righteousness in the valley, embodying the divine heritage of its founder.

### The Humble Reunion with Phaiju Mahendra
In time, Atia Guru encountered Phaiju Mahendra, the minister who had faithfully ruled the original kingdom left by Dattamani. Upon learning that Atia Guru was the rightful heir—the son of his former king—the minister offered to relinquish power and restore the throne. Atia Guru, ever humble and detached from worldly ambition, declined. He declared that since his father had willingly bestowed the kingdom upon the minister, it rightfully belonged to him and his line. Instead, Atia Guru requested that Phaiju Mahendra continue his wise governance.

In gratitude and alliance, Phaiju Mahendra offered his beautiful and virtuous daughter, Savirei Panthoibi, in marriage to Atia Guru. The union was blessed, and the couple established a joyful, prosperous life in their newly created divine kingdom. Thus began the golden lineage of the Khumals, rooted in renunciation, divine favor, and selfless dharma—a foundation that would shape the destiny of their descendants for generations.

### FAQ - Frequently Asked Questions

**Q1: Where does the story start?**
**A:** From the Mahabharata – Arjuna + Chitrangada → Babruvahana → Dattamani.

**Q2: Why does Dattamani leave the throne?**
**A:** He is very religious and doesn’t like worldly rule. He goes to the forest for penance and gives the kingdom to his minister Phaiju Mahendra.

**Q3: Who is Atia Guru?**
**A:** Son of Dattamani (born to Jutheswari in the forest). He is the main founder of the Khumal clan.

**Q4: What is the 'Yaibung' and how did he get it?**
**A:** A small magical drum – whatever you wish for comes true when you play it. He gets it from Lord Vishnu (in crow form) after catching the crow that was reviving cut grass.

**Q5: What did Atia Guru do with the Yaibung?**
**A:** Created a big kingdom, palaces, army, servants, and lots of wealth.

**Q6: What happened with Phaiju Mahendra?**
**A:** Atia Guru refused to take back the old kingdom (very humble). Instead, he married Phaiju’s daughter Savirei Panthoibi.

**Q7: Main lesson of the chapter?**
**A:** Renunciation, devotion, humility, and using divine gifts for good.
        `
      },
      hinglish: {
        title: "Adhyaya 1: Divya Shuruat aur 'Yaibung' ka Chamatkar",
        content: `
# Adhyaya 1: Divya Shuruat aur 'Yaibung' ka Chamatkar

### Arjuna ki Vansh aur Dattamani ka Tyag
Khumal Puran ki pavitra gatha Mahabharata ke yug se shuru hoti hai. Mahan Pandava yoddha Arjuna, apne vanvas ke dauran, Manipur (Kangleipak) pahunche aur wahan ki rajkumari Chitrangada se vivah kiya. Unke putra Babruvahana huye, jinhone baad mein rajya sambhala. Babruvahana ke putra Dattamani huye, jo bachpan se hi bahut dharmik pravriti ke the.

Dattamani ka mann raj-paat mein nahi lagta tha. Apne pita ke baad gaddi par baithne ke bawajood, unhone moksha ki talash mein rajya tyag diya aur jungle mein tapasya karne chale gaye. Unhone apna poora rajya apne bharosemand mantri Phaiju Mahendra ko saunp diya. Yeh tyag dharma ki mahanata ko dikhata hai. Jungle mein unka vivah Jutheswari se hua aur unke putra Atia Guru (Likla Khomba) ka janam hua, jo Khumal vansh ke purvaj bane.

### Atia Guru ki Shiksha aur 'Yaibung' ka Chamatkar
Atia Guru bachpan se hi asadharan the. Mahadev ne unhe swayam yuddh-kala, dhyan aur yoga ki shiksha di. Lekhin unke jeevan ka sabse bada mod tab aaya jab unhe Lord Vishnu ka divya uphar mila.

Ek din Atia Guru jungle mein chhan ghaas kaat rahe the. Thakaan ki wajah se woh katti hui ghaas chhodkar ghar aa gaye. Agle din jab woh laute, toh unhone dekha ki katti hui ghaas phir se khadi ho gayi hai aur zinda hai. Atia Guru ne chhupkar dekha toh ek kauwa (jo Lord Vishnu ka avatar tha) niche aaya aur ek chhota dhol bajaya, jisse ghaas phir se jeevit ho gayi. Atia Guru ne us kauwe ko pakad liya aur kauwe ne apni azadi ke badle unhe woh jaadui dhol diya, jise 'Yaibung' kaha jata hai.

### 'Yaibung' ki Shakti se Rajya ki Sthapna
Yaibung koi aam dhol nahi tha, ismein divya shakti thi. Atia Guru jo bhi chahte, bas dhol bajate aur unki iccha poori ho jati. Unhone iska upyog bhalaai ke liye kiya:
* Unhone ek vishal aur upjau rajya banaya jismein sundar mahal aur khet the.
* Mantriyon aur yoddhaon ki ek sena taiyar ho gayi.
* Logon ke liye dhan-daulat aur khush-haali aayi.

### Phaiju Mahendra ke saath Milan
Samay ke saath Atia Guru ki mulaqat Phaiju Mahendra se hui. Jab mantri ko pata chala ki Atia Guru unke purane raja Dattamani ke putra hain, toh unhone rajya wapas karne ki peshkash ki. Lekin Atia Guru ne mana kar diya aur kaha ki jo unke pita ne de diya, woh ab mantri ka hi hai. Phaiju Mahendra ne khush hokar apni beti Savirei Panthoibi ka vivah Atia Guru se kar diya. Is tarah Khumal vansh ki shuruat hui, jo tyag aur dharma par adharit hai.

### FAQ - Aksar Pooche Jaane Waale Sawaal

**S1: Kahani kahan se shuru hoti hai?**
**J:** Mahabharata se – Arjuna + Chitrangada → Babruvahana → Dattamani.

**S2: Dattamani ne raj-paat kyun chhoda?**
**J:** Woh bahut dharmik the aur unhe duniyadari pasand nahi thi. Woh tapasya ke liye jungle chale gaye aur rajya apne mantri Phaiju Mahendra ko saunp diya.

**S3: Atia Guru kaun hain?**
**J:** Dattamani ke putra (jungle mein Jutheswari se janme). Woh Khumal vansh ke mukhya sansthapak hain.

**S4: 'Yaibung' kya hai aur unhe yeh kaise mila?**
**J:** Ek chhota jaadui dhol – ise bajane par aapki har iccha poori hoti hai. Unhe yeh Lord Vishnu (kauwe ke roop mein) se mila, jab unhone us kauwe ko pakda jo katti hui ghaas ko phir se zinda kar raha tha.

**S5: Atia Guru ne Yaibung ke saath kya kiya?**
**J:** Unhone ek bada rajya, mahal, sena, sevak aur bahut saara dhan banaya.

**S6: Phaiju Mahendra ke saath kya hua?**
**J:** Atia Guru ne purana rajya wapas lene se mana kar diya (bahut vinamra the). Iske bajaye, unhone Phaiju ki beti Savirei Panthoibi se vivah kiya.

**S7: Is adhyaya ka mukhya sabak kya hai?**
**J:** Tyag, bhakti, vinamrata, aur divya upharon ka bhalaai ke liye upyog.
        `
      },
      bn: {
        title: "ঐশ্বরিক শুরু এবং 'য়াইবং'-এর অলৌকিক ঘটনা",
        content: `
# ঐশ্বরিক শুরু এবং 'য়াইবং'-এর অলৌকিক ঘটনা

### অর্জুন ও দত্তমণির ত্যাগ
খুমল পুরাণের পবিত্র কাহিনী শুরু হয় মহাভারতের মহাকাব্যিক যুগ থেকে। বিখ্যাত পাণ্ডব যোদ্ধা অর্জুন, তাঁর বনবাসের সময় প্রাচীন মণিপুরে (কাংলেইপাক) আসেন এবং রাজা চিত্রবাহনের কন্যা চিত্রাঙ্গদাকে বিবাহ করেন। তাঁদের মিলনে বভ্রুবাহন জন্মগ্রহণ করেন, যিনি পরে সিংহাসনে বসেন। বভ্রুবাহনের পুত্র ছিলেন দত্তমণি, যিনি শৈশব থেকেই অত্যন্ত ধার্মিক ছিলেন।

দত্তমণি রাজকীয় ক্ষমতার প্রতি কোনো মোহ অনুভব করেননি। পিতার মৃত্যুর পর সিংহাসনে বসলেও তিনি আধ্যাত্মিক মুক্তির জন্য রাজ্য ত্যাগ করে বনে তপস্যা করতে যান। যাওয়ার আগে তিনি তাঁর বিশ্বস্ত মন্ত্রী ফাইজুমহেন্দ্রের হাতে রাজ্যের সমস্ত দায়িত্ব তুলে দেন। এই নিঃস্বার্থ ত্যাগ ক্ষমতার চেয়ে ধর্মকে প্রাধান্য দেওয়ার এক অনন্য উদাহরণ। বনে দত্তমণি জুথেশ্বরীকে বিবাহ করেন এবং তাঁদের ঘরে অতিয়া গুরু (লিকলা খোম্বা) জন্মগ্রহণ করেন, যিনি খুমল বংশের আদি পুরুষ।

### অতিয়া গুরুর শিক্ষা এবং 'য়াইবং'-এর অলৌকিক ঘটনা
অতিয়া গুরু কোনো সাধারণ শিশু ছিলেন না। মহাদেব স্বয়ং তাঁকে যুদ্ধবিদ্যা, ধ্যান ও যোগের শিক্ষা দিয়েছিলেন। তবে তাঁর জীবনের সবচেয়ে বড় মোড় আসে ভগবান বিষ্ণুর কৃপায়।

একদিন অতিয়া গুরু বনে ঘাস কাটতে গিয়েছিলেন। ক্লান্ত হয়ে তিনি কাটা ঘাস রেখে বাড়ি ফিরে আসেন। পরদিন ফিরে এসে তিনি অবাক হয়ে দেখেন যে কাটা ঘাসগুলো আবার জীবন্ত হয়ে দাঁড়িয়ে আছে। তিনি লুকিয়ে থেকে দেখলেন যে একটি কাক (যিনি আসলে ভগবান বিষ্ণুর অবতার ছিলেন) নিচে নেমে এসে একটি ছোট ঢোল বাজাল, যা ঘাসগুলোকে আবার জীবন্ত করে তুলল। অতিয়া গুরু কাকটিকে ধরে ফেলেন এবং কাকটি তার মুক্তির বিনিময়ে তাঁকে সেই জাদুকরী ঢোলটি দেয়, যার নাম 'য়াইবং'।

### 'য়াইবং'-এর শক্তিতে রাজ্য প্রতিষ্ঠা
য়াইবং কেবল একটি বস্তু ছিল না, এটি ছিল ঐশ্বরিক শক্তির আধার। অতিয়া গুরু যা চাইতেন, ঢোলটি বাজালেই তা সাথে সাথে পূর্ণ হতো। তিনি এই শক্তিকে কল্যাণের কাজে ব্যবহার করেন:
* তিনি একটি বিশাল ও উর্বর রাজ্য তৈরি করেন।
* অনুগত মন্ত্রী ও যোদ্ধাদের একটি বাহিনী তৈরি হয়।
* প্রজাদের জন্য সম্পদ ও সমৃদ্ধি আসে।

### ফাইজুমহেন্দ্রের সাথে মিলন
সময়ের সাথে সাথে অতিয়া গুরুর সাথে ফাইজুমহেন্দ্রের দেখা হয়। মন্ত্রী যখন জানতে পারেন যে অতিয়া গুরু তাঁর প্রাক্তন রাজা দত্তমণির পুত্র, তখন তিনি রাজ্য ফিরিয়ে দেওয়ার প্রস্তাব দেন। কিন্তু অতিয়া গুরু তা প্রত্যাখ্যান করেন এবং বলেন যে তাঁর পিতা যা দান করেছেন তা মন্ত্রীরই প্রাপ্য। ফাইজুমহেন্দ্র তাঁর কন্যা সবিরেই পান্থোইবিকে অতিয়া গুরুর সাথে বিবাহ দেন। এভাবেই খুমল বংশের গৌরবময় যাত্রা শুরু হয়, যার ভিত্তি ছিল ত্যাগ এবং ধর্ম।

### FAQ - প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী

**প্রশ্ন ১: গল্পটি কোথা থেকে শুরু হয়?**
**উত্তর:** মহাভারত থেকে – অর্জুন + চিত্রাঙ্গদা → বভ্রুবাহন → দত্তমণি।

**প্রশ্ন ২: দত্তমণি কেন সিংহাসন ত্যাগ করেন?**
**উত্তর:** তিনি অত্যন্ত ধার্মিক ছিলেন এবং জাগতিক শাসন পছন্দ করতেন না। তিনি তপস্যার জন্য বনে চলে যান এবং তাঁর মন্ত্রী ফাইজুমহেন্দ্রের হাতে রাজ্য তুলে দেন।

**প্রশ্ন ৩: অতিয়া গুরু কে?**
**উত্তর:** দত্তমণির পুত্র (বনে জুথেশ্বরীর গর্ভে জন্ম)। তিনি খুমল বংশের প্রধান প্রতিষ্ঠাতা।

**প্রশ্ন ৪: 'য়াইবং' কী এবং তিনি এটি কীভাবে পেলেন?**
**উত্তর:** একটি ছোট জাদুকরী ঢোল – এটি বাজালে আপনার প্রতিটি ইচ্ছা পূরণ হয়। তিনি এটি ভগবান বিষ্ণুর (কাক রূপে) কাছ থেকে পান, যখন তিনি সেই কাকটিকে ধরে ফেলেন যা কাটা ঘাসকে আবার জীবন্ত করছিল।

**প্রশ্ন ৫: অতিয়া গুরু য়াইবং দিয়ে কী করেছিলেন?**
**উত্তর:** একটি বিশাল রাজ্য, প্রাসাদ, সেনাবাহিনী, সেবক এবং প্রচুর সম্পদ তৈরি করেছিলেন।

**প্রশ্ন ৬: ফাইজুমহেন্দ্রের কী হয়েছিল?**
**উত্তর:** অতিয়া গুরু পুরনো রাজ্য ফিরিয়ে নিতে অস্বীকার করেন (অত্যন্ত বিনয়ী ছিলেন)। পরিবর্তে, তিনি ফাইজুমহেন্দ্রের কন্যা সবিরেই পান্থোইবিকে বিবাহ করেন।

**প্রশ্ন ৭: এই অধ্যায়ের মূল শিক্ষা কী?**
**উত্তর:** ত্যাগ, ভক্তি, নম্রতা এবং ঐশ্বরিক উপহারকে মঙ্গলের কাজে ব্যবহার করা।
        `
      }
    }
  },
  {
    id: 'ch2',
    translations: {
      en: {
        title: 'The Coronation of Pakhangba and Divine Incarnations',
        content: `
# The Coronation of Pakhangba and Divine Incarnations

### The Six Sons and Their Divine Origins
Atia Guru, blessed with the sacred 'yaibung' and established in his prosperous kingdom, entered into sacred unions with five virtuous wives. From these marriages were born six illustrious sons, each embodying distinct divine energies and laying the foundation for the great clans (salai) that would shape the destiny of the valley:
* **Senamahi and Konthok Konsil (later renowned as Pakhangba)**: These two were the sons of Savirei Panthoibi, the beloved daughter of Phaiju Mahendra. They were considered earthly manifestations of Anantadeva (the infinite serpent form of Vishnu), symbolizing eternity, protection, and cosmic balance.
* **Mangang Guru**: Born to Promila, he carried the essence of leadership and expansion, becoming the progenitor of the Mangang lineage.
* **Luang Guru**: The son of Urmila, he was an incarnation of the Sun God (Surya), radiating valor, enlightenment, and the life-giving power of the celestial orb—ancestor to the Luwang clan.
* **Angom and Mairang (also called Moirang in some traditions)**: Born respectively to Leisang Khombi and Changning Khombi, they embodied strength, artistry, and guardianship, founding the Angom and Moirang clans.

These six sons represented the divine fragmentation of Atia Guru's legacy, mirroring the broader pantheon where gods incarnate to guide humanity and establish righteous rule.

### The Trial of the Seven Orbits
As Atia Guru advanced in years, his thoughts turned to succession. To select a worthy heir who combined strength with profound wisdom, he devised a supreme test. Summoning his sons before the royal throne, he declared: "Whosoever returns to me first after circling the world seven times shall inherit this throne and rule as king."

The elder brothers, filled with ambition and confidence in their prowess, immediately departed on swift mounts—horses, elephants, or mythical steeds—embarking on arduous journeys across mountains, seas, and distant lands to complete the seven global orbits.

The youngest, Konthok Konsil, however, was overcome with sorrow and uncertainty. He returned weeping to his mother, Savirei Panthoibi, seeking guidance. In her infinite maternal wisdom—infused with divine insight—she revealed a profound secret: "My son, your father is the embodiment of the entire world. The throne upon which he sits represents the center of the universe. By circling him and his throne seven times with pure devotion, you will have circumambulated the cosmos itself."

Trusting his mother's words, Konthok Konsil returned to the palace. With reverence and love, he walked around his father and the throne seven times, his heart overflowing with filial piety.

When Atia Guru inquired in astonishment how his youngest son had returned so swiftly, Konthok replied humbly: "To me, my father is my entire world. By circling you seven times, I have encircled the universe."

Deeply moved by this display of devotion, wisdom, and understanding of dharma, Atia Guru embraced him. He bestowed upon the youth the sacred name **Pakhangba**—meaning "one who knows (or recognizes) his father"—a title signifying profound realization of origins, lineage, and divine truth. Atia Guru then crowned Pakhangba as king, entrusting him with the throne, the 'yaibung', and the sacred duty of ruling the kingdom with righteousness. This coronation marked the dawn of Pakhangba's legendary reign, blending human kingship with divine guardianship.

### The Human Incarnation of Mahadev and Durga
During this auspicious era, atop the sacred Nongmaijing peak—overlooking the verdant beauty of the Manipur valley—Lord Mahadev (Shiva) stood in contemplation with Goddess Durga. Enchanted by the land's spiritual potency and the need to guide its clans toward harmony and reform, Mahadev expressed his desire: "Let us descend in human forms to this blessed valley, becoming the ancestral deities (Apokpa) of its people and infusing their lineages with our divine essence."

Mahadev decreed that he would be born as the son of Pakhangba, to establish a noble lineage rooted in ascetic wisdom and power. He instructed Durga to incarnate as the daughter of Indra (the king of gods) and a celestial Gandharva maiden named Malang, ensuring her birth carried the fierce yet compassionate energy of the Divine Mother.

In fulfillment of this celestial plan:
* **Mahadev** entered the womb of Pakhangba’s queen, Suchitra, and was born as **Khumal Guru**—the enlightened founder of the Khumal clan, embodying Shiva's transformative and protective qualities.
* **Goddess Durga** was born as **Nongpok Leima Panthaibi** ("Queen of the East"), a radiant incarnation of valor, wisdom, fertility, and victory, destined to unite with Khumal Guru in sacred marriage and further the divine unfolding in the valley.

Thus, through these incarnations, the cosmic forces of Shiva and Shakti manifested in human form among the Khumals, bridging the indigenous spiritual traditions with broader Hindu divinity and setting the stage for the clan's golden age of prosperity, martial glory, and spiritual depth.
        `
      },
      hinglish: {
        title: 'Adhyaya 2: Pakhangba ka Rajyabhishek aur Divya Avtar',
        content: `
# Adhyaya 2: Pakhangba ka Rajyabhishek aur Divya Avtar

### Chheh Putra aur Unki Divya Utpatti
Atia Guru, jinhe pavitra 'yaibung' ka aashirwad mila tha aur jo apne samriddh rajya mein sthapit the, unhone paanch gunvati patniyon ke saath vivah kiya. In vivahon se chheh pratishthit putra paida hue, jinmein se pratyek alag-alag divya urjaon ko darshate the aur unhone bade kulon (salai) ki neev rakhi jo ghati ke bhagya ko aakaar denge:
* **Senamahi aur Konthok Konsil (baad mein Pakhangba ke naam se prasiddh)**: Ye dono Phaiju Mahendra ki priya putri Savirei Panthoibi ke putra the. Unhe Anantadeva (Vishnu ka anant sarp roop) ka prithvi par prakat hona mana jata tha, jo anant-kaal, suraksha aur brahmandiya santulan ka prateek hai.
* **Mangang Guru**: Promila se janme, unhone netritva aur vistar ka saar dhara, aur Mangang vansh ke janak bane.
* **Luang Guru**: Urmila ke putra, ve Surya Dev ke avtar the, jo veerta, gyan aur akash-pind ki jeevan-dayini shakti ko bikherte the—Luwang kul ke purvaj.
* **Angom aur Mairang (kuch paramparaon mein Moirang bhi kaha jata hai)**: Kramshah Leisang Khombi aur Changning Khombi se janme, unhone shakti, kala aur raksha ka roop dhara, Angom aur Moirang kulon ki sthapna ki.

Ye chheh putra Atia Guru ki virasat ke divya vibhajan ko darshate the, jo us brahmandiya sabha ki chhavi hai jahan devta manavta ka marg-darshan karne aur dharmik shasan sthapit karne ke liye avtar lete hain.

### Saat Parikramao ki Pariksha
Jaise-jaise Atia Guru ki umra badhi, unka dhyan uttaradhikar ki or gaya. Ek aise yogya uttaradhikari ko chunne ke liye jo shakti ke saath gehre gyan ka mishran ho, unhone ek sarvochch pariksha banayi. Apne putron ko raj-singhasan ke samne bulakar unhone ghoshna ki: "Jo koi bhi duniya ke saat chakkar lagakar sabse pehle mere paas lautega, wahi is singhasan ka uttaradhikari hoga aur raja ke roop mein shasan karega."

Bade bhai, mahatvakanksha aur apni kshamta par vishwas se bhare hue, turant tez sawariyon—ghodo, hathiyon ya pauranik sawariyon—par nikal pade, pahado, samudro aur door-daraz ki zameeno ki kathin yatraon par saat vaishvik chakkar poore karne ke liye.

Sabse chhota, Konthok Konsil, halanki, dukh aur anishchit-ta se bhar gaya. Woh rote hue apni mata, Savirei Panthoibi ke paas gaya, marg-darshan maangne. Unki anant matritv-shakti aur divya drishti ne ek gehra rahasya bataya: "Mere putra, tumhare pita poori duniya ka saakshaat roop hain. Woh singhasan jis par woh baithte hain, brahmand ka kendra hai. Poori bhakti ke saath unke aur unke singhasan ke saat chakkar lagakar, tumne swayam brahmand ki parikrama kar li hogi."

Apni mata ke shabdon par vishwas karke, Konthok Konsil mahal lauta. Shraddha aur prem ke saath, usne apne pita aur singhasan ke saat chakkar lagaye, uska hriday pitr-bhakti se bhar gaya.

Jab Atia Guru ne ashcharya se pucha ki unka sabse chhota putra itni jaldi kaise laut aaya, toh Konthok ne vinamrata se uttar diya: "Mere liye, mere pita hi meri poori duniya hain. Aapke saat chakkar lagakar, maine brahmand ko gher liya hai."

Bhakti, gyan aur dharma ki is samajh se gehre prabhavit hokar, Atia Guru ne use gale laga liya. Unhone us yuva ko pavitra naam **Pakhangba** diya—jiska arth hai "woh jo apne pita ko janta (ya pehchanta) hai"—ek upadhi jo mool, vansh aur divya satya ki gehri samajh ko darshati hai. Atia Guru ne tab Pakhangba ka rajyabhishek kiya, use singhasan, 'yaibung' aur dharmikta ke saath rajya par shasan karne ka pavitra kartavya saunpa. Is rajyabhishek ne Pakhangba ke pauranik shasan ki shuruat ki, jismein manav raj-pad aur divya raksha ka mishran tha.

### Mahadev aur Durga ka Manav Avtar
Is shubh yug ke dauran, pavitra Nongmaijing choti par—Manipur ghati ki hari-bhari sundarta ko dekhte hue—Bhagwan Mahadev (Shiva) Devi Durga ke saath chintan mein khade the. Zameen ki adhyatmik shakti aur iske kulon ko sadbhavna aur sudhaar ki or le jaane ki zaroorat se prabhavit hokar, Mahadev ne apni ichchha vyakt ki: "Aaiye hum is pavitra ghati mein manav roop mein utrein, iske logon ke purvaj devta (Apokpa) banein aur unke vanshon mein apna divya saar bhar dein."

Mahadev ne aadesh diya ki ve Pakhangba ke putra ke roop mein janmenge, taaki tapasvi gyan aur shakti mein rachi-basi ek kulin vanshavali sthapit ki ja sake. Unhone Durga ko Indra (devon ke raja) aur Malang naam ki ek gandharva kanya ki putri ke roop mein avtar lene ka nirdesh diya, taaki unka janm Divya Mata ki bhayankar magar karunamyi urja ko dhara kare.

Is divya yojna ki poorti mein:
* **Mahadev** ne Pakhangba ki rani, Suchitra ke garbh mein pravesh kiya aur **Khumal Guru** ke roop mein janme—Khumal kul ke gyan-prapt sansthapak, jo Shiva ke parivartankari aur rakshatmak gunon ko darshate hain.
* **Devi Durga** ka janm **Nongpok Leima Panthaibi** ("Poorv ki Rani") ke roop mein hua, jo veerta, gyan, prajanan aur vijay ka ek chamaktadar avtar thi, jinhe pavitra vivah mein Khumal Guru ke saath judna tha aur ghati mein divya vistar ko aage badhana tha.

Is prakar, in avtaron ke madhyam se, Shiva aur Shakti ki brahmandiya shaktiyan Khumals ke beech manav roop mein prakat huin, jo swadeshi adhyatmik paramparaon ko vyapak Hindu devatva ke saath jodti hain aur kul ke samriddhi, yuddh-kaushal aur adhyatmik gehrai ke swarnim yug ke liye manch taiyaar karti hain.
        `
      },
      bn: {
        title: 'পাখাংবার রাজ্যাভিষেক এবং ঐশ্বরিক অবতার',
        content: `
# পাখাংবার রাজ্যাভিষেক এবং ঐশ্বরিক অবতার

### ছয় পুত্র এবং তাদের ঐশ্বরিক উৎস
অতিয়া গুরু, পবিত্র 'য়াইবুং' (yaibung)-এর আশীর্বাদপুষ্ট এবং তাঁর সমৃদ্ধ রাজ্যে প্রতিষ্ঠিত হয়ে পাঁচজন গুণবতী স্ত্রীর সাথে বিবাহ বন্ধনে আবদ্ধ হন। এই বিবাহগুলি থেকে ছয়জন মহিমান্বিত পুত্র জন্মগ্রহণ করেন, যাদের প্রত্যেকেই স্বতন্ত্র ঐশ্বরিক শক্তির অধিকারী ছিলেন এবং তাঁরা সেই মহান গোষ্ঠীগুলির (সালাই) ভিত্তি স্থাপন করেছিলেন যা উপত্যকার ভাগ্য নির্ধারণ করবে:
* **সেনামাহি এবং কোন্থোক কোন্সিল (পরবর্তীতে পাখাংবা নামে পরিচিত)**: এই দুজন ছিলেন ফাইজূ মহেন্দ্রের প্রিয় কন্যা সবিরেই পান্থোইবির পুত্র। তাঁদের অনন্তদেবের (বিষ্ণুর অনন্ত সর্প রূপ) পার্থিব প্রকাশ হিসেবে গণ্য করা হতো, যা অনন্তকাল, সুরক্ষা এবং মহাজাগতিক ভারসাম্যের প্রতীক।
* **মংগাং গুরু**: প্রোমিলার গর্ভে জন্ম নেওয়া এই পুত্র নেতৃত্বের সারাংশ বহন করতেন এবং মংগাং বংশের আদিপুরুষ হন।
* **লুয়াং গুরু**: উর্মিলার পুত্র, তিনি ছিলেন সূর্য দেবের অবতার, যিনি বীরত্ব, জ্ঞান এবং মহাকাশীয় পিণ্ডের জীবনদায়ী শক্তি বিকিরণ করতেন—লুয়াং গোষ্ঠীর পূর্বপুরুষ।
* **অংগম এবং মৈরাং (কিছু ঐতিহ্যে মৈরাং-কেও মইরাং বলা হয়)**: যথাক্রমে লৈসাং খোম্বি এবং চাংনিং খোম্বির গর্ভে জন্ম নেওয়া এই পুত্ররা শক্তি, শিল্পকলা এবং অভিভাবকত্বের রূপ ধারণ করেছিলেন এবং অংগম ও মইরাং গোষ্ঠী প্রতিষ্ঠা করেছিলেন।

এই ছয় পুত্র অতিয়া গুরুর উত্তরাধিকারের ঐশ্বরিক বিভাজনকে প্রতিনিধিত্ব করতেন, যা সেই বৃহত্তর দেবমন্ডলীর প্রতিফলন যেখানে দেবতারা মানবতাকে পথ দেখাতে এবং ধার্মিক শাসন প্রতিষ্ঠা করতে অবতার গ্রহণ করেন।

### সাত পরিক্রমার পরীক্ষা
অতিয়া গুরুর বয়স বাড়ার সাথে সাথে তাঁর চিন্তা উত্তরাধিকারের দিকে ধাবিত হয়। শক্তি এবং গভীর জ্ঞানের সমন্বয় আছে এমন একজন যোগ্য উত্তরাধিকারী নির্বাচন করার জন্য তিনি একটি সর্বোচ্চ পরীক্ষা তৈরি করেন। রাজসিংহাসনের সামনে তাঁর পুত্রদের ডেকে তিনি ঘোষণা করেন: "যে কেউ সাতবার পৃথিবী প্রদক্ষিণ করে সবার আগে আমার কাছে ফিরে আসবে, সে-ই এই সিংহাসনের উত্তরাধিকারী হবে এবং রাজা হিসেবে শাসন করবে।"

বড় ভাইরা, উচ্চাকাঙ্ক্ষা এবং নিজেদের ক্ষমতার ওপর আত্মবিশ্বাসে ভরপুর হয়ে অবিলম্বে দ্রুতগামী বাহন—ঘোড়া, হাতি বা পৌরাণিক বাহনে চড়ে পর্বত, সমুদ্র এবং দূর-দূরান্তের দুর্গম পথে সাতটি বৈশ্বিক পরিক্রমা সম্পন্ন করতে বেরিয়ে পড়েন।

তবে ছোট ছেলে কোন্থোক কোন্সিল দুঃখ এবং অনিশ্চয়তায় ভেঙে পড়েন। তিনি কাঁদতে কাঁদতে তাঁর মা সবিরেই পান্থোইবির কাছে গিয়ে পথনির্দেশ চান। তাঁর মা তাঁর অসীম মাতৃত্বের প্রজ্ঞা এবং ঐশ্বরিক অন্তর্দৃষ্টি দিয়ে একটি গভীর রহস্য উন্মোচন করেন: "বৎস, তোমার পিতাই সমগ্র বিশ্বের মূর্ত প্রতীক। তিনি যে সিংহাসনে বসেন তা মহাবিশ্বের কেন্দ্র। বিশুদ্ধ ভক্তি সহকারে তাঁকে এবং তাঁর সিংহাসনকে সাতবার প্রদক্ষিণ করলে তুমি স্বয়ং মহাবিশ্বকেই প্রদক্ষিণ করবে।"

মায়ের কথায় বিশ্বাস রেখে কোন্থোক কোন্সিল প্রাসাদে ফিরে আসেন। শ্রদ্ধা ও ভালোবাসা সহকারে তিনি তাঁর পিতা এবং সিংহাসনকে সাতবার প্রদক্ষিণ করেন, তাঁর হৃদয় পিতৃভক্তিতে ভরে ওঠে।

যখন অতিয়া গুরু বিস্ময়ের সাথে জিজ্ঞাসা করলেন যে তাঁর ছোট ছেলে এত দ্রুত কীভাবে ফিরে এল, কোন্থোক বিনীতভাবে উত্তর দিলেন: "আমার কাছে আমার পিতাই আমার সমগ্র জগত। আপনাকে সাতবার প্রদক্ষিণ করে আমি মহাবিশ্বকেই প্রদক্ষিণ করেছি।"

ভক্তি, প্রজ্ঞা এবং ধর্মের এই গভীর উপলব্ধিতে মুগ্ধ হয়ে অতিয়া গুরু তাঁকে আলিঙ্গন করেন। তিনি সেই যুবককে পবিত্র নাম **পাখাংবা** প্রদান করেন—যার অর্থ "যিনি তাঁর পিতাকে জানেন (বা চেনেন)"—একটি উপাধি যা উৎস, বংশ এবং ঐশ্বরিক সত্যের গভীর উপলব্ধিকে নির্দেশ করে। অতিয়া গুরু এরপর পাখাংবাকে রাজা হিসেবে অভিষিক্ত করেন এবং তাঁকে সিংহাসন, 'য়াইবুং' এবং ধার্মিকতার সাথে রাজ্য শাসনের পবিত্র দায়িত্ব অর্পণ করেন। এই রাজ্যাভিষেক পাখাংবার কিংবদন্তি শাসনের সূচনা করে, যেখানে মানব রাজপদ এবং ঐশ্বরিক অভিভাবকত্বের মিলন ঘটে।

### মহাদেব ও দুর্গার মানব অবতার
এই শুভ যুগে, পবিত্র নংমাইজিং পাহাড়ের চূড়ায়—মণিপুর উপত্যকার সবুজ সৌন্দর্য অবলোকন করে—ভগবান মহাদেব (শিব) দেবী দুর্গার সাথে ধ্যানে মগ্ন ছিলেন। এই ভূমির আধ্যাত্মিক শক্তি এবং এর গোষ্ঠীগুলোকে সম্প্রীতি ও সংস্কারের দিকে পরিচালিত করার প্রয়োজনীয়তায় মুগ্ধ হয়ে মহাদেব তাঁর ইচ্ছা প্রকাশ করেন: "আসুন আমরা এই ধন্য উপত্যকায় মানব রূপে অবতীর্ণ হই, এর জনগণের আদি দেবতা (অপোকপা) হই এবং তাদের বংশধারায় আমাদের ঐশ্বরিক সারাংশ সঞ্চারিত করি।"

মহাদেব নির্দেশ দেন যে তিনি পাখাংবার পুত্র হিসেবে জন্মগ্রহণ করবেন, যাতে বৈরাগ্যপূর্ণ জ্ঞান এবং শক্তিতে সমৃদ্ধ একটি মহৎ বংশধারা প্রতিষ্ঠা করা যায়। তিনি দুর্গাকে ইন্দ্র (দেবরাজ) এবং মালং নামক এক গন্ধর্ব কন্যার ঘরে জন্মগ্রহণ করার নির্দেশ দেন, যাতে তাঁর জন্ম দেবী মাতার উগ্র অথচ করুণাময় শক্তি বহন করে।

এই ঐশ্বরিক পরিকল্পনা অনুযায়ী:
* **মহাদেব** পাখাংবার মহিষী সুচিত্রার গর্ভে প্রবেশ করেন এবং **খুমল গুরু** হিসেবে জন্মগ্রহণ করেন—খুমল গোষ্ঠীর জ্ঞানালোকিত প্রতিষ্ঠাতা, যিনি শিবের রূপান্তরকারী এবং সুরক্ষামূলক গুণের অধিকারী।
* **দেবী দুর্গা** **নংপোক লৈমা পান্থৈবি** ("পূর্বের রাণী") হিসেবে জন্মগ্রহণ করেন, যিনি বীরত্ব, প্রজ্ঞা, উর্বরতা এবং বিজয়ের এক উজ্জ্বল অবতার ছিলেন, যাঁকে পবিত্র বিবাহে খুমল গুরুর সাথে মিলিত হতে হয়েছিল এবং উপত্যকায় ঐশ্বরিক প্রকাশকে আরও এগিয়ে নিতে হয়েছিল।

এভাবেই এই অবতারদের মাধ্যমে শিব এবং শক্তির মহাজাগতিক শক্তি খুমলদের মধ্যে মানব রূপে প্রকাশিত হয়েছিল, যা দেশীয় আধ্যাত্মিক ঐতিহ্যের সাথে বৃহত্তর হিন্দু দেবত্বের সেতুবন্ধন তৈরি করেছিল এবং গোষ্ঠীর সমৃদ্ধি, রণকৌশল এবং আধ্যাত্মিক গভীরতার স্বর্ণযুগের সূচনা করেছিল।
        `
      }
    }
  },
  {
    id: 'ch3',
    translations: {
      en: {
        title: 'The Golden Age of the Khumals and Pakhangba’s Departure',
        content: `
# The Golden Age of the Khumals and Pakhangba’s Departure

### The Divine Union of Khumal Guru and Nongpok Leima Panthaibi
In accordance with the ancient divine plan ordained by the celestial forces, Khumal Guru—the earthly incarnation of Mahadev (Shiva)—and Nongpok Leima Panthaibi—the fierce and benevolent incarnation of Durga—finally met in the sacred valley. Their union was not merely a mortal marriage but a cosmic alignment that infused the land with spiritual potency and prosperity.

This sacred bond gave rise to the illustrious Laisram lineage, from which many noble families of the Khumal clan trace their origins. The descendants of Khumal Guru proliferated across the kingdom, founding prominent households, establishing administrative structures, and upholding the high traditions of the Khumal salai. As noted by the chronicler Nabakhendra, who proudly identifies himself as a descendant of this divine Laisram line, these ancestors embodied righteousness, wisdom, and martial valor. The Khumals, often regarded as one of the seven principal clans (alongside Ningthouja, Luwang, Angom, Moirang, Khaba-Nganba, and Chenglei/Sarang-Leishangthem), grew into a powerful principality in the eastern and southeastern parts of the valley, contributing to the cultural and political mosaic of early Kangleipak (Manipur).

### Pakhangba’s Benevolent Rule and the Onset of Conflict
During this era, Pakhangba—the primordial dragon-serpent deity, often fused with the historical king Nongda Lairen Pakhangba (the founder of the Ningthouja dynasty around 33 CE)—ruled as the supreme protector of the Meiteis while maintaining close ties with the Khumal kingdom. Pakhangba symbolized unity, knowledge of one's origins (his name literally means "one who knows his father"), and divine kingship. Legends describe him as a shape-shifter who could assume serpentine or dragon forms, guarding the land and its people.

However, a challenging phase emerged when Pakhangba began demanding a daily sacrifice of 108 lives from the Khumal King as tribute or ritual offering. This demand, interpreted in some accounts as a test of loyalty or a symbolic requirement tied to cosmic balance, proved impossible for the righteous Khumal ruler. A man of peace, compassion, and dharma, he refused to slaughter his own subjects or livestock in such numbers, declaring that no king could sustain such bloodshed without destroying his realm.

### The Departure of Pakhangba and the Shift of Power
Deeply moved yet firm in his divine prerogative, Pakhangba accepted the refusal. Before vanishing from the mortal realm, he bestowed the full sovereignty of the kingdom—the Gadi (throne)—upon the Khumal King. He declared that, since the required sacrifices could not be met, he would withdraw his visible presence, transforming into his pure spiritual essence and no longer manifesting physically among humans.

Pakhangba then departed for the central Meitei domains, eventually ascending to his eternal divine form. His exit marked the end of an era where gods walked openly among men. The Khumal kingdom continued to flourish for generations, enjoying prosperity in agriculture, craftsmanship, and spiritual practices. Yet, without the physical guardianship of the divine king, it became susceptible to internal rivalries, factionalism, and external threats from neighboring principalities.

### The Emergence of Legendary Warriors and the Khumal Prestige
Despite these vulnerabilities, this period—often remembered as the golden age of the Khumals—produced extraordinary leaders and warriors who upheld the clan's honor. Among them stood figures like Kiyamba (originally named Taurangchao), a master of warfare whose ferocity earned him his title: "Kiyamba," meaning one who instills terror in enemies. Under such skilled commanders, the Khumals defended their territories fiercely, expanded influence where possible, and preserved their prestige as a formidable salai.

The Khumals maintained relative autonomy longer than some other clans, resisting full assimilation into the rising Ningthouja (Meitei) confederacy. Their warriors were renowned for martial prowess, contributing to the broader Meitei tradition of chivalry, rigorous training, and defense against invaders (such as from Burmese, Chinese, or other directions). The clan's emphasis on righteousness, divine heritage, and community welfare set a high standard, even as the valley's principalities gradually unified under Ningthouja dominance in later centuries.
        `
      },
      hinglish: {
        title: 'Khumals ka Swarnim Yug aur Pakhangba ki Vidai',
        content: `
# Khumals ka Swarnim Yug aur Pakhangba ki Vidai

### Khumal Guru aur Nongpok Leima Panthaibi ka Divya Milan
Prachin divya yojna ke anusar, Khumal Guru—jo Mahadev (Shiva) ke avatar the—aur Nongpok Leima Panthaibi—jo Durga ki avatar thi—aakhirkar pavitra ghaati mein mile. Unka milan sirf ek sadharan vivah nahi tha, balki ek brahmandiya ghatna thi jisne dharti ko adhyatmik shakti aur samriddhi se bhar diya.

Is pavitra bandhan se mahan Laisram vansh ka janam hua, jisse Khumal vansh ke kai kulin parivar apni jadien jodte hain. Khumal Guru ke vanshaj pure rajya mein phail gaye, bade gharane banaye, prashasanik dhancha sthapit kiya aur Khumal salai ki mahan paramparaon ko banaye rakha. Jaisa ki itihaskar Nabakhendra ne bataya hai, jo khud ko is divya Laisram vansh ka vanshaj batate hain, in purvajon ne dharm, buddhi aur yuddh-kaushal ko apnaya. Khumals, jinhe saat mukhya vanshon mein se ek mana jata hai, ghaati ke purvi aur dakshin-purvi hisson mein ek shaktishali rajya ke roop mein ubhre.

### Pakhangba ka Dayalu Shasan aur Sangharsh ki Shuruat
Is yug mein, Pakhangba—jo mukhya sarp-devta the aur jinhe aksar aitihasik raja Nongda Lairen Pakhangba se juda mana jata hai—Meiteis ke mukhya rakshak ke roop mein shasan karte the, jabki Khumal rajya ke saath unke gehre sambandh the. Pakhangba ekta aur divya raj-pad ke prateek the. Kahaniyon ke anusar, woh apna roop badal sakte the aur sarp ya dragon ka roop dharan karke dharti ki raksha karte the.

Halanki, ek mushkil samay tab aaya jab Pakhangba ne Khumal Raja se rozana 108 jeevon ke balidan ki maang ki. Yeh maang dharmik Khumal raja ke liye asambhav thi. Shanti aur dharm ke maarg par chalne wale raja ne apne logon ya janwaron ko itni badi sankhya mein maarne se inkaar kar diya, yeh kehte huye ki koi bhi raja apne rajya ko tabah kiye bina itna khoon-kharaba nahi kar sakta.

### Pakhangba ki Vidai aur Shakti ka Badlav
Is inkaar se prabhavit hokar, Pakhangba ne ise sweekar kiya. Manav lok se gayab hone se pehle, unhone rajya ki puri prabhusatta—Gadi (sinhasan)—Khumal Raja ko saunp di. Unhone ghoshna ki ki kyunki balidan ki shartein puri nahi ho sakti, isliye woh apni bhautik maujoodgi khatam kar denge aur sirf adhyatmik roop mein rahenge.

Pakhangba phir Meitei kshetron ki taraf chale gaye aur apne anant divya roop mein vileen ho gaye. Unki vidai ne us yug ka ant kiya jahan devta khuleaam manushyon ke beech ghumte the. Khumal rajya kayi peedhiyon tak phalta-phoolta raha, lekin divya raja ki bhautik suraksha ke bina, yeh andaruni dushmani aur bahari khatron ke liye kamzor ho gaya.

### Mahan Yoddhaon ka Uday aur Khumal ka Samman
In kamzoriyon ke bawajood, yeh samay—jise aksar Khumals ka swarnim yug kaha jata hai—ne ashadharan netaon aur yoddhaon ko janam diya. Unme se ek the Kiyamba (asli naam Taurangchao), jo yuddh kala ke mahir the. Unki bhayanakta ki wajah se unhe "Kiyamba" naam mila, jiska matlab hai dushmanon mein khauf paida karne wala. Aise kushal senapatiyon ke netritva mein, Khumals ne apni zameen ki raksha ki aur apna samman banaye rakha.

Khumals ne kayi anya vanshon ki tulna mein lambe samay tak apni swatantrata banaye rakhi. Unke yoddha apni bahaduri ke liye mashhoor the, jo Meitei paramparaon mein apna yogdan dete rahe. Dharm aur divya virasat par vansh ke zor ne ek uncha darja sthapit kiya, bhale hi baad ki sadiyon mein ghaati ke rajya Meitei (Ningthouja) ke netritva mein ek ho gaye.
        `
      },
      bn: {
        title: 'খুমলদের স্বর্ণযুগ এবং পাখাংবার প্রস্থান',
        content: `
# খুমলদের স্বর্ণযুগ এবং পাখাংবার প্রস্থান

### খুমল গুরু এবং নংপোক লৈমা পান্থৈবির ঐশ্বরিক মিলন
স্বর্গীয় শক্তি দ্বারা নির্ধারিত প্রাচীন ঐশ্বরিক পরিকল্পনা অনুযায়ী, খুমল গুরু—যিনি মহাদেবের (শিব) পার্থিব অবতার—এবং নংপোক লৈমা পান্থৈবি—যিনি দুর্গার উগ্র ও দয়ালু অবতার—অবশেষে পবিত্র উপত্যকায় মিলিত হন। তাঁদের মিলন কেবল একটি মরণশীল বিবাহ ছিল না, বরং এটি ছিল একটি মহাজাগতিক সংযোগ যা এই ভূমিকে আধ্যাত্মিক শক্তি এবং সমৃদ্ধিতে ভরিয়ে দিয়েছিল।

এই পবিত্র বন্ধন থেকে জন্ম নেয় বিখ্যাত লাইশরাম বংশধারা, যেখান থেকে খুমল বংশের অনেক অভিজাত পরিবার তাদের উৎস খুঁজে পায়। খুমল গুরুর বংশধররা সমগ্র রাজ্যে ছড়িয়ে পড়ে, বিশিষ্ট পরিবার গঠন করে, প্রশাসনিক কাঠামো প্রতিষ্ঠা করে এবং খুমল সালাইয়ের উচ্চ ঐতিহ্য রক্ষা করে। ইতিবৃত্তকার নবকেন্দ্র, যিনি গর্বের সাথে নিজেকে এই ঐশ্বরিক লাইশরাম বংশের বংশধর হিসেবে পরিচয় দেন, উল্লেখ করেছেন যে এই পূর্বপুরুষরা ন্যায়পরায়ণতা, প্রজ্ঞা এবং সামরিক বীরত্বের প্রতীক ছিলেন। খুমলরা, যাদের সাতটি প্রধান বংশের অন্যতম হিসেবে গণ্য করা হয়, উপত্যকার পূর্ব ও দক্ষিণ-পূর্ব অংশে একটি শক্তিশালী রাজ্যে পরিণত হয় এবং আদি কাংলেইপাকের (মণিপুর) সাংস্কৃতিক ও রাজনৈতিক বৈচিত্র্যে অবদান রাখে।

### পাখাংবার দয়ালু শাসন এবং সংঘাতের সূচনা
এই যুগে পাখাংবা—আদি ড্রাগন-সর্প দেবতা, যাকে প্রায়শই ঐতিহাসিক রাজা নংদা লাইরেন পাখাংবার সাথে অভিন্ন মনে করা হয়—মৈতৈদের পরম রক্ষক হিসেবে শাসন করতেন এবং খুমল রাজ্যের সাথে ঘনিষ্ঠ সম্পর্ক বজায় রাখতেন। পাখাংবা ঐক্য, উৎসের জ্ঞান (তাঁর নামের অর্থ "যিনি তাঁর পিতাকে চেনেন") এবং ঐশ্বরিক রাজত্বের প্রতীক ছিলেন। কিংবদন্তি অনুযায়ী তিনি রূপ পরিবর্তন করতে পারতেন এবং সর্প বা ড্রাগন রূপ ধারণ করে দেশ ও মানুষকে রক্ষা করতেন।

তবে, একটি কঠিন পর্যায় শুরু হয় যখন পাখাংবা খুমল রাজার কাছে প্রতিদিন ১০৮টি প্রাণের বলিদানের দাবি করতে শুরু করেন। এই দাবিটি ন্যায়পরায়ণ খুমল রাজার পক্ষে পূরণ করা অসম্ভব ছিল। শান্তি, করুণা এবং ধর্মের অনুসারী রাজা তাঁর নিজের প্রজা বা গবাদি পশুকে এভাবে হত্যা করতে অস্বীকার করেন এবং ঘোষণা করেন যে কোনো রাজাই তাঁর রাজ্য ধ্বংস না করে এমন রক্তপাত সহ্য করতে পারেন না।

### পাখাংবার প্রস্থান এবং ক্ষমতার পরিবর্তন
এই প্রত্যাখ্যানে গভীরভাবে প্রভাবিত হয়েও পাখাংবা তা মেনে নেন। মরণশীল জগত থেকে অদৃশ্য হওয়ার আগে তিনি খুমল রাজাকে রাজ্যের পূর্ণ সার্বভৌমত্ব—গদি (সিংহাসন)—প্রদান করেন। তিনি ঘোষণা করেন যে যেহেতু প্রয়োজনীয় বলিদান পূরণ করা সম্ভব নয়, তাই তিনি তাঁর দৃশ্যমান উপস্থিতি প্রত্যাহার করে নেবেন এবং বিশুদ্ধ আধ্যাত্মিক সত্তায় রূপান্তরিত হবেন।

পাখাংবা তখন কেন্দ্রীয় মৈতৈ অঞ্চলে চলে যান এবং অবশেষে তাঁর অনন্ত ঐশ্বরিক রূপে বিলীন হন। তাঁর প্রস্থান সেই যুগের অবসান ঘটায় যখন দেবতারা মানুষের মধ্যে প্রকাশ্যে বিচরণ করতেন। খুমল রাজ্য কয়েক প্রজন্ম ধরে সমৃদ্ধি লাভ করে, কিন্তু ঐশ্বরিক রাজার ভৌত সুরক্ষা ছাড়া এটি অভ্যন্তরীণ প্রতিদ্বন্দ্বিতা এবং প্রতিবেশী রাজ্যগুলোর বাহ্যিক হুমকির মুখে দুর্বল হয়ে পড়ে।

### কিংবদন্তি যোদ্ধাদের উত্থান এবং খুমলদের মর্যাদা
এই দুর্বলতা সত্ত্বেও, এই সময়টি—যাকে প্রায়শই খুমলদের স্বর্ণযুগ হিসেবে স্মরণ করা হয়—অসাধারণ নেতা এবং যোদ্ধাদের জন্ম দিয়েছিল। তাঁদের মধ্যে কিয়ম্বা (আসল নাম তৌরাংচাও) ছিলেন অন্যতম, যিনি যুদ্ধবিদ্যায় এতটাই পারদর্শী ছিলেন যে তাঁর উগ্রতার জন্য তাঁকে "কিয়ম্বা" উপাধি দেওয়া হয়েছিল, যার অর্থ শত্রুদের মনে ত্রাস সৃষ্টিকারী। এই ধরনের দক্ষ সেনাপতিদের অধীনে খুমলরা তাদের অঞ্চল রক্ষা করেছিল এবং একটি শক্তিশালী সালাই হিসেবে তাদের মর্যাদা বজায় রেখেছিল।

খুমলরা অন্যান্য অনেক বংশের তুলনায় দীর্ঘকাল আপেক্ষিক স্বায়ত্তশাসন বজায় রেখেছিল এবং উদীয়মান মৈতৈ কনফেডারেশনের সাথে পূর্ণ একীভূতকরণ প্রতিরোধ করেছিল। তাঁদের যোদ্ধারা সামরিক দক্ষতার জন্য বিখ্যাত ছিলেন এবং মৈতৈ ঐতিহ্যের বীরত্ব ও প্রতিরক্ষায় অবদান রেখেছিলেন। ন্যায়পরায়ণতা এবং ঐশ্বরিক ঐতিহ্যের ওপর বংশের গুরুত্ব একটি উচ্চ মানদণ্ড স্থাপন করেছিল, এমনকি পরবর্তী শতাব্দীগুলোতে উপত্যকার রাজ্যগুলো মৈতৈ (নিংথৌজা) শাসনের অধীনে ঐক্যবদ্ধ হওয়ার পরেও।
        `
      }
    }
  },
  {
    id: 'ch4',
    translations: {
      en: {
        title: 'Conspiracy, War, and the Downfall of Khumal Rule',
        content: `
# Conspiracy, War, and the Downfall of Khumal Rule

### The Seeds of Betrayal
The once-glorious Khumal kingdom, rooted in divine lineage and protected by ancestral spirits, began its decline not from external conquest alone but from the poison of internal discord. Khumal Atal, the younger brother of the reigning Khumal King, lived in perpetual paranoia. Haunted by unfounded fears that his brother might one day eliminate him to secure the throne for his own heirs, Atal's mind turned dark. In a moment of desperation, he abandoned his homeland and sought refuge in the rising Meitei kingdom to the west.

There, Atal approached the Meitei King with treacherous intent. He offered insider knowledge and promised to aid in the subjugation of his own people, driven by a twisted desire for self-preservation and perhaps revenge against imagined slights. This act of fratricidal betrayal would become a cautionary tale in Meitei chronicles, illustrating how fear can corrupt even those born of noble blood.

### The Theft of the Sacred 'Yaibung'
Atal revealed the kingdom's greatest secret to the Meitei ruler: "As long as the 'yaibung'—the small, enchanted drum of divine power—remains in the possession of the Khumal King, no enemy can prevail against him." This yaibung was no ordinary instrument; it was a sacred relic said to house protective spirits, its rhythmic beats invoking ancestral guardians and ensuring victory in battle.

Under cover of night and employing cunning disguises, Atal infiltrated the royal palace. Through stealth, deception, and perhaps the aid of sympathetic insiders, he stole the yaibung and delivered it to the Meitei court. With the drum removed, the supernatural shield around the Khumal realm weakened, exposing its warriors to mortal vulnerabilities for the first time.

### The Initial Battles and Persistent Khumal Valor
Emboldened, the Meiteis launched assaults on Khumal territories not once, but three times. Yet even without the yaibung's full protection, the Khumals proved formidable. Their legendary warriors—trained in the arts of spear, sword, and strategy—repelled each invasion with fierce resistance. The Meitei forces retreated in disarray, their pride wounded by the stubborn defiance of a people who fought as if the spirits still lingered among them.

### Alliance with Moirang and The Fatal Weakness
Frustrated, Atal provided further treacherous counsel to turn the tide. He urged the Meitei King to seek aid from the neighboring Moirang kingdom. Long-standing rivalries and border disputes had created enmity between the Khumals and Moirangs. The Moirang ruler, seeing an opportunity to settle old scores and gain territory, readily agreed to join the coalition.

Atal also disclosed a hidden vulnerability known only to insiders: the Khumals would lose their senses and descend into madness upon consuming the juice or sap of the silk-cotton tree (known locally as semal or tera in Manipuri lore). This tree, revered in many traditions for its majestic blooms and symbolic strength, held a paradoxical poison for the Khumal bloodline.

### The River Strategy and the Onset of Madness
Guided by Atal's plan, the allied forces devised a sinister tactic. They felled numerous silk-cotton trees upstream along the river that served as the primary source of drinking water for the Khumal heartland. The chopped trunks and branches were cast into the current, allowing the toxic sap to leach into the flowing water.

Unaware, the Khumals drank from the contaminated river. Gradually, then catastrophically, madness took hold. The once-disciplined warriors and citizens began exhibiting erratic behavior: confusion, hallucinations, and uncontrollable rage. In their delirium, chaos unfolded. Khumal soldiers rushed to their boats to launch a counterattack but, in their frenzy, forgot to untie the mooring ropes. They rowed desperately through the night, expending all energy in futile circles while tethered in place.

By dawn, still believing the dry land to be water, they dragged their heavy boats across fields overgrown with white-flowered sanna grass, mistaking the swaying blooms for waves. Exhaustion and paranoia turned inward; brother fought brother, comrade turned on comrade in a nightmarish self-destruction.

### The Final Onslaught and Tragic Lament
When the combined Meitei-Moirang army advanced at last, they encountered not a formidable foe but a broken people. The Khumal forces lay scattered—some slain by their own hands, others collapsed in exhaustion. Among the fallen was the Khumal King himself, struck down in the melee.

Khumal Atal, witnessing the lifeless body of his brother, was overcome by unbearable grief. His loud lamentations and cries of anguish revealed his true identity to the victorious Meiteis. The conquerors, realizing the depth of his betrayal and the fratricidal horror it had wrought, looked upon him with a mix of contempt and pity. The Khumal rule ended in tragedy, its legacy marred by the very blood ties meant to protect it.
        `
      },
      hinglish: {
        title: 'Saajish, Yuddh aur Khumal Shasan ka Patan',
        content: `
# Saajish, Yuddh aur Khumal Shasan ka Patan

### Vishwasghaat ke Beej
Ek samay ka mahan Khumal rajya, jo divya vansh aur purvajon ki aatmaon dwara surakshit tha, uska patan sirf bahari hamlon se nahi, balki andaruni kalah ke zeher se shuru hua. Khumal Atal, jo us samay ke Khumal Raja ke chhote bhai the, hamesha darr mein rehte the. Unhe lagta tha ki unka bhai unhe maar dega taaki sinhasan uske apne bachon ko mil sake. Is darr ne Atal ke mann ko andhera kar diya. Ek pal ki mayoosi mein, unhone apni matrubhumi chhod di aur pashchim mein ubharte huye Meitei rajya mein sharan li.

Wahan, Atal ne Meitei Raja ke paas jaakar vishwasghaat ki peshkash ki. Unhone rajya ke gupt raaz batane aur apne hi logon ko harane mein madad karne ka vaada kiya. Yeh bhai-bhai ke beech ka dhokha Meitei itihas mein ek sabaq ban gaya, jo dikhata hai ki kaise darr kisi bhi nek insaan ko bhatka sakta hai.

### Pavitra 'Yaibung' ki Chori
Atal ne Meitei raja ko rajya ka sabse bada raaz bataya: "Jab tak 'yaibung'—divya shakti wala chhota dhol—Khumal Raja ke paas hai, koi bhi dushman unhe hara nahi sakta." Yeh yaibung koi aam dhol nahi tha; yeh ek pavitra vastu thi jismein rakshak aatmaon ka vaas tha, aur iski awaaz purvajon ko yuddh mein jeet ke liye bulati thi.

Raat ke andhere mein aur bhesh badalkar, Atal ne mahal mein pravesh kiya. Chori aur dhokhe se, unhone yaibung chura liya aur use Meitei darbar mein le gaye. Dhol ke bina, Khumal rajya ki suraksha kavach kamzor ho gayi, aur pehli baar unke yoddha dushmanon ke liye kamzor pad gaye.

### Shuruati Yuddh aur Khumals ki Bahaduri
Hausla badhne par, Meiteis ne Khumal ilakon par ek nahi, balki teen baar hamla kiya. Lekhin yaibung ke bina bhi, Khumals bahut bahadur sabit huye. Unke mahan yoddhaon ne har hamle ka datkar muqabla kiya. Meitei sena ko har baar piche hatna pada, kyunki Khumal log aise lad rahe the jaise aatmaein abhi bhi unke saath hon.

### Moirang ke saath Gathbandhan aur Ek Badi Kamzori
Pareshan hokar, Atal ne jeetne ke liye ek aur ghatiya salaah di. Unhone Meitei Raja se kaha ki padosi Moirang rajya se madad maangein. Khumals aur Moirangs ke beech purani dushmani thi. Moirang raja ne purane hisaab barabar karne aur zameen pane ka mauka dekha aur saath dene ke liye taiyar ho gaya.

Atal ne ek aur gupt baat batayi: Khumal log agar 'silk-cotton' (semal ya tera) ped ka ras ya sap pee lein, toh woh apna hosh kho dete hain aur paagal ho jate hain. Yeh ped kai paramparaon mein mahan mana jata hai, lekin Khumal vansh ke liye yeh ek zeher ki tarah tha.

### Nadi ki Ran-neeti aur Paagalpan ki Shuruat
Atal ki yojna ke anusar, sena ne ek chaal chali. Unhone nadi ke upar ki taraf bahut saare semal ke ped kaat diye, jo Khumal logon ke peene ke paani ka mukhya zariya tha. Pedon ka ras nadi ke paani mein mil gaya.

Anjan Khumal logon ne wahi zehrila paani piya. Dhire-dhire, sab par paagalpan sawar hone laga. Yoddha aur aam log ajeeb harkatein karne lage: bhram, ghabraat aur gussa un par haavi ho gaya. Is paagalpan mein sab kuch bikhar gaya. Khumal sainik hamla karne ke liye apni naon (boats) ki taraf bhage, lekin paagalpan mein naon ki rassi kholna hi bhool gaye. Woh poori raat naon chalate rahe, lekin rassi bandhi hone ki wajah se ek hi jagah gol-gol ghumte rahe.

Subah hone tak, unhe laga ki sookhi zameen hi paani hai, aur woh apni bhari naon ko 'sanna' ghaas ke maidanon mein khinchne lage, ghaas ke phoolon ko paani ki lehrein samajhkar. Thakaan aur darr ki wajah se bhai-bhai se ladne laga, aur dost-dost ka dushman ban gaya.

### Antim Hamla aur Dardnak Vilap
Jab Meitei-Moirang ki sena ne aakhir mein hamla kiya, toh unhe koi mazboot dushman nahi, balki tute huye log mile. Khumal sena bikhri hui thi—kuch ne khud ko hi maar liya tha, toh kuch thakaan se gir gaye the. In sab ke beech Khumal Raja bhi maare gaye.

Khumal Atal ne jab apne bhai ki laash dekhi, toh woh dukh se toot gaye. Unka rona aur cheekhna sunkar Meiteis ko unki asli pehchan pata chali. Meiteis ne unhe nafrat aur taras ki nazar se dekha. Khumal shasan ka ant ek dukhbhari kahani ban gaya, jahan apno ke hi dhokhe ne sab kuch khatam kar diya.
        `
      },
      bn: {
        title: 'ষড়যন্ত্র, যুদ্ধ এবং খুমল শাসনের পতন',
        content: `
# ষড়যন্ত্র, যুদ্ধ এবং খুমল শাসনের পতন

### বিশ্বাসঘাতকতার বীজ
এককালের গৌরবময় খুমল রাজ্য, যা ঐশ্বরিক বংশধারা এবং পূর্বপুরুষদের আত্মা দ্বারা সুরক্ষিত ছিল, তার পতন কেবল বাইরের আক্রমণের কারণে নয়, বরং অভ্যন্তরীণ কলহের বিষে শুরু হয়েছিল। তৎকালীন খুমল রাজার ছোট ভাই খুমল অটল সর্বদা এক অজানা ভয়ে থাকতেন। তিনি ভাবতেন যে তাঁর ভাই হয়তো একদিন তাঁকে হত্যা করবেন যাতে সিংহাসন নিজের সন্তানদের জন্য সুরক্ষিত থাকে। এই ভয় অটলের মনকে বিষিয়ে তোলে। চরম হতাশায় তিনি নিজের মাতৃভূমি ত্যাগ করেন এবং পশ্চিমে উদীয়মান মৈতৈ রাজ্যে আশ্রয় নেন।

সেখানে অটল মৈতৈ রাজার কাছে গিয়ে বিশ্বাসঘাতকতার প্রস্তাব দেন। তিনি রাজ্যের গোপন তথ্য দেওয়ার এবং নিজের লোকেদের দমনে সাহায্য করার প্রতিশ্রুতি দেন। ভাইয়ের প্রতি এই বিশ্বাসঘাতকতা মৈতৈ ইতিহাসে একটি সতর্কবার্তা হয়ে রয়ে গেছে, যা দেখায় যে কীভাবে ভয় একজন অভিজাত মানুষকেও কলুষিত করতে পারে।

### পবিত্র 'য়াইবং' চুরি
অটল মৈতৈ শাসককে রাজ্যের সবচেয়ে বড় গোপন কথাটি জানান: "যতক্ষণ 'য়াইবং'—ঐশ্বরিক শক্তির সেই ছোট ঢোলটি—খুমল রাজার কাছে থাকবে, ততক্ষণ কোনো শত্রু তাঁকে পরাজিত করতে পারবে না।" এই য়াইবং কোনো সাধারণ বাদ্যযন্ত্র ছিল না; এটি ছিল একটি পবিত্র বস্তু যাতে রক্ষাকারী আত্মাদের বাস ছিল এবং এর শব্দ যুদ্ধে বিজয়ের জন্য পূর্বপুরুষদের আহ্বান করত।

রাতের অন্ধকারে এবং ছদ্মবেশ ধারণ করে অটল রাজপ্রাসাদে প্রবেশ করেন। চাতুর্য ও প্রতারণার মাধ্যমে তিনি য়াইবং চুরি করেন এবং মৈতৈ দরবারে নিয়ে যান। ঢোলটি হারিয়ে যাওয়ায় খুমল রাজ্যের অতিপ্রাকৃত সুরক্ষা কবচ দুর্বল হয়ে পড়ে এবং প্রথমবারের মতো তাদের যোদ্ধারা শত্রুর কাছে অসহায় হয়ে পড়ে।

### প্রাথমিক যুদ্ধ এবং খুমলদের অদম্য বীরত্ব
সাহস পেয়ে মৈতৈরা খুমল অঞ্চলে একবার নয়, তিনবার আক্রমণ চালায়। কিন্তু য়াইবং-এর পূর্ণ সুরক্ষা ছাড়াও খুমলরা অত্যন্ত শক্তিশালী প্রমাণিত হয়। তাদের কিংবদন্তি যোদ্ধারা প্রতিটি আক্রমণকে প্রচণ্ড প্রতিরোধের সাথে প্রতিহত করে। মৈতৈ বাহিনী বিশৃঙ্খলভাবে পিছু হটতে বাধ্য হয়, কারণ খুমলরা এমনভাবে লড়ছিল যেন আত্মারা এখনও তাদের সাথে আছে।

### মৈরাং-এর সাথে জোট এবং একটি মারাত্মক দুর্বলতা
হতাশ হয়ে অটল জয়ের জন্য আরও একটি বিশ্বাসঘাতকতামূলক পরামর্শ দেন। তিনি মৈতৈ রাজাকে প্রতিবেশী মৈরাং রাজ্যের সাহায্য নিতে বলেন। খুমল এবং মৈরাংদের মধ্যে দীর্ঘদিনের শত্রুতা ছিল। মৈরাং শাসক পুরনো হিসাব চুকিয়ে নেওয়ার এবং জমি দখলের সুযোগ দেখে এই জোটে যোগ দিতে রাজি হন।

অটল আরও একটি গোপন দুর্বলতা প্রকাশ করেন: খুমলরা যদি 'সিল্ক-কটন' (শিমুল বা তেরা) গাছের রস পান করে, তবে তারা তাদের জ্ঞান হারিয়ে ফেলে এবং উন্মাদ হয়ে যায়। এই গাছটি অনেক ঐতিহ্যে মহিমান্বিত হলেও খুমল বংশের জন্য এটি ছিল এক মারাত্মক বিষ।

### নদীর কৌশল এবং উন্মাদনার সূচনা
অটলের পরিকল্পনা অনুযায়ী মিত্রবাহিনী একটি কুটিল কৌশল অবলম্বন করে। তারা নদীর উজানে প্রচুর শিমুল গাছ কেটে ফেলে, যা ছিল খুমলদের পানীয় জলের প্রধান উৎস। গাছের বিষাক্ত রস নদীর জলে মিশে যায়।

অজান্তেই খুমলরা সেই দূষিত জল পান করে। ধীরে ধীরে সবার মধ্যে উন্মাদনা ছড়িয়ে পড়ে। এককালের সুশৃঙ্খল যোদ্ধা এবং নাগরিকরা অদ্ভুত আচরণ শুরু করে: বিভ্রান্তি, হ্যালুসিনেশন এবং অনিয়ন্ত্রিত ক্রোধ তাদের গ্রাস করে। এই উন্মাদনায় বিশৃঙ্খলা ছড়িয়ে পড়ে। খুমল সৈন্যরা পাল্টা আক্রমণ করার জন্য তাদের নৌকার দিকে ছুটে যায়, কিন্তু উত্তেজনার বশে তারা নৌকার দড়ি খুলতেই ভুলে যায়। তারা সারা রাত প্রাণপণে নৌকা চালায়, কিন্তু দড়ি বাঁধা থাকায় এক জায়গাতেই গোল গোল ঘুরতে থাকে।

ভোর হওয়ার পরও তারা শুকনো জমিকে জল মনে করে মাঠের ওপর দিয়ে তাদের ভারী নৌকাগুলো টানতে শুরু করে, ঘাসের সাদা ফুলগুলোকে জলের ঢেউ ভেবে ভুল করে। ক্লান্তি এবং ভয়ে ভাই ভাইয়ের সাথে লড়তে শুরু করে এবং বন্ধু বন্ধুর শত্রুতে পরিণত হয়।

### চূড়ান্ত আক্রমণ এবং করুণ বিলাপ
মৈতৈ-মৈরাং বাহিনী যখন শেষ পর্যন্ত আক্রমণ করে, তখন তারা কোনো শক্তিশালী শত্রুর মুখোমুখি হয়নি, বরং এক বিধ্বস্ত জাতির দেখা পায়। খুমল বাহিনী চারদিকে ছড়িয়ে ছিটিয়ে ছিল—কেউ নিজের হাতেই প্রাণ হারিয়েছে, কেউ ক্লান্তিতে লুটিয়ে পড়েছে। এই বিশৃঙ্খলার মধ্যে খুমল রাজা নিজেও নিহত হন।

খুমল অটল যখন তাঁর ভাইয়ের প্রাণহীন দেহ দেখেন, তখন তিনি অসহ্য শোকে ভেঙে পড়েন। তাঁর উচ্চস্বরে বিলাপ এবং আর্তনাদ মৈতৈদের কাছে তাঁর আসল পরিচয় প্রকাশ করে দেয়। বিজয়ীরা তাঁর বিশ্বাসঘাতকতা এবং এর ভয়াবহ পরিণতি দেখে তাঁর প্রতি ঘৃণা ও করুণার দৃষ্টিতে তাকায়। খুমল শাসনের অবসান ঘটে এক ট্র্যাজেডির মাধ্যমে, যেখানে নিজের রক্তের সম্পর্কই ধ্বংসের কারণ হয়ে দাঁড়ায়।
        `
      }
    }
  },
  {
    id: 'ch5',
    translations: {
      en: {
        title: 'The New Era—Birth of Meiteis and Bishnupriyas',
        content: `
# The New Era—Birth of Meiteis and Bishnupriyas

### The Legacy of Khumal Atal and the Emergence of New Lineages
In the aftermath of the Khumal kingdom's tragic fall, Khumal Atal—the architect of his own clan's downfall through betrayal—found refuge among the victorious Meiteis. He and his descendants integrated into Meitei society, where their bloodline gave rise to two prominent and respected social groups, often regarded as high-ranking or noble within the broader Meitei fold:
* **The Hawbam group**: Descendants of Atal's son Hawba, who was born in the household of a hillman (reflecting inter-clan or inter-ethnic unions common in the valley's fluid alliances).
* **The Ngangbam group**: Descendants of Atal's son Ngangba, so named because he was born at the moment when the first red rays of sunrise illuminated the land—a auspicious sign interpreted as divine favor.

These lineages carried forward elements of Khumal heritage, blending into the evolving Meitei identity while retaining memories of their ancestral prestige.

### The Reign of King Garib Niwaj and the Restoration of Khumal Honor
Generations passed until the ascension of the formidable King Garib Niwaj (also known as Pamheiba or Gopal Singh), who ruled Manipur from approximately 1709 to 1748 CE. A warrior-king renowned for consolidating power, expanding territories, and transforming the religious landscape, Garib Niwaj received a profound divine vision one night. The ancestral deity Pakhangba—the serpentine protector and symbol of royal legitimacy—appeared in his dream. Pakhangba instructed the king that, for his rule to be truly peaceful and legitimate, a descendant of the ancient Khumal royal line must perform the ritual of sprinkling sacred water on his head during the coronation ceremony. This act would symbolically reaffirm the divine continuity of kingship across the valley's clans.

In obedience to this celestial command, the king sought out such a descendant. He located Maimu, a direct heir of the Khumal lineage living in obscurity. Maimu was escorted to the capital with royal honors: seated atop an elephant, shaded by the grand Chong (a large, ornate royal umbrella symbolizing sovereignty and protection). From this moment, he earned the title **Maimuchongkhalba** ("the one who received the Chong"). The surviving Khumal people rejoiced at this recognition, seeing it as a partial restoration of their clan's dignity and a bridge between past glory and the present Meitei-dominated era.

### The Arrival of Vaishnavism and the Great Religious Division
During Garib Niwaj's reign, a pivotal religious transformation swept the kingdom with the arrival of the revered preacher Santa Das Mahapurush (also called Santadas Gosai, Shantidas Gosai, or Shantidas Adhikari). A Vaishnavite saint from Sylhet (in present-day Bangladesh), he belonged to the Ramanandi or Gaudiya tradition and propagated a purified form of devotion centered on Lord Vishnu (and his avatars, particularly Krishna and Rama).

The saint introduced a formal shuddhikaran (purification) ritual: all subjects were required to immerse in the sacred Nongkhrang Tank (a holy water body), perform penance, and undergo initiation to embrace the new faith fully. This marked the official adoption of Vaishnavism as the state religion, supplanting or integrating elements of the indigenous Sanamahism.

The population responded in two distinct ways, leading to a lasting schism:
* **The Meiteis**: The majority followed the Gosai's directives, participating in the bath and penance. They integrated the new rituals into their practices, blending them with existing traditions, and became the core adherents of what evolved into Manipuri Vaishnavism under royal patronage.
* **The Bishnupriyas**: Led by the Khumal descendant (Maimuchongkhalba) and his followers, this group respectfully declined the immersion. They argued that their ancestors had long been pure devotees of Vishnu, practicing an ancient form of the faith without need for further "purification." Requesting direct initiation into the Vishnu cult, they emphasized their pre-existing devotion.

Moved by their sincerity and lineage, the Gosai honored them with the name **Bishnupriyas** ("darlings" or "beloved of Vishnu"). This group, primarily from the remnants of clans like Khumal, Angom, Luwang, and Moirang (collectively the "Pancha Bishnupriyas"), maintained distinct social boundaries. Over time, the two communities—once sharing common ancestral roots—grew apart due to mutual refusal to intermingle fully, creating enduring social and cultural distinctions.

### The Divine Benediction and Eternal Promise
The Khumal Puran concludes with a sacred assurance from Mahadev (Lord Shiva) himself: Whosoever preserves this sacred text in their home, worships it, or listens to its recitation with devotion on Fridays and Sundays shall be shielded from incurable ailments, and their household will overflow with wealth, prosperity, and harmony.

Thus ends the chronicle of the Khumal Puran—a tale of divine origins, heroic rises, tragic betrayals, and spiritual rebirths. It serves as both historical memory and devotional guide for those who trace their heritage to the ancient Khumal lineage, reminding all of the intertwined fates of the Meiteis and Bishnupriyas in the sacred valley of Kangleipak (Manipur).
        `
      },
      hinglish: {
        title: 'Adhyaya 5: Naya Yug—Meiteis aur Bishnupriyas ka Janam',
        content: `
# Adhyaya 5: Naya Yug—Meiteis aur Bishnupriyas ka Janam

### Khumal Atal ki Virasat aur Naye Vansh ka Uday
Khumal rajya ke dukhad patan ke baad, Khumal Atal—jisne apne hi vansh ka vinash kiya tha—ne vijayi Meiteis ke beech sharan li. Woh aur unke vanshaj Meitei samaj mein ghul-mil gaye, jahan unke khoon ne do bade aur sammanit samajik samuhon ko janam diya:
* **Hawbam samuh**: Atal ke bete Hawba ke vanshaj, jinka janam ek pahadi vyakti ke ghar mein hua tha.
* **Ngangbam samuh**: Atal ke bete Ngangba ke vanshaj, jinka naam isliye pada kyunki unka janam suryoday ki pehli lal kiran ke saath hua tha—ise ek shubh sanket mana gaya.

Yeh vansh Khumal virasat ko aage le gaye aur Meitei pehchan mein mil gaye, lekin apne purvajon ke samman ki yaadein hamesha barkarar rakhi.

### Raja Garib Niwaj ka Shasan aur Khumal Samman ki Bahali
Kayi peedhiyan beetne ke baad, mahan Raja Garib Niwaj (Pamheiba ya Gopal Singh) ka shasan aaya, jinhone 1709 se 1748 CE tak Manipur par raj kiya. Ek raat, Raja ko ek divya sapna aaya. Purvajon ke rakshak devta Pakhangba unke sapne mein prakat huye. Pakhangba ne Raja ko nirdesh diya ki unka shasan tabhi shantipurna aur vaidh hoga, jab ek prachin Khumal shahi vansh ka waris unke rajyabhishek par pavitra jal chhidakne ki rasm poori karega.

Raja ne aise vanshaj ki talash ki aur Maimu ko dhundha, jo Khumal vansh ke seedhe waris the. Maimu ko poore shahi samman ke saath rajdhani laya gaya: unhe haathi par bithaya gaya aur unke upar 'Chong' (ek badi shahi chhatri) lagayi gayi. Is pal se, unhe **'Maimuchongkhalba'** ("jisne Chong prapt kiya") ka khitab mila. Khumal logon ne is samman ka jashn manaya, ise apne vansh ke samman ki wapsi ke roop mein dekha.

### Vaishnavism ka Aagman aur Bada Dharmik Vibhajan
Garib Niwaj ke shasan ke dauran, Santa Das Mahapurush ke aagman se rajya mein ek bada dharmik badlav aaya. Woh Sylhet se aaye ek Vaishnav sant the jinhone Bhagwan Vishnu ki bhakti ka prachar kiya.

Sant ne ek 'shuddhikaran' rasm shuru ki: sabhi logon ko pavitra 'Nongkhrang Tank' mein dubki lagani thi aur naye dharm ko apnana tha. Yeh Manipur mein Vaishnavism ko rajya dharm banane ki shuruat thi.

Logon ne is par do tarah se pratikriya di:
* **Meiteis**: Adhiktam logon ne Gosai ki baat maani aur shuddhikaran kiya. Woh 'Manipuri Vaishnavism' ke mukhya anuyayi bane.
* **Bishnupriyas**: Maimuchongkhalba aur unke anuyayiyon ne is shuddhikaran se inkaar kar diya. Unhone kaha ki unke purvaj sadiyon se Vishnu ke bhakt rahe hain aur unhe kisi naye shuddhikaran ki zaroorat nahi hai. Unhone seedhe Vishnu ki bhakti ki diksha maangi.

Unki sachayi aur bhakti dekhkar, Gosai ne unhe **'Bishnupriyas'** (Vishnu ke pyare) ka naam diya. Yeh samuh mukhya roop se Khumal, Angom, Luwang aur Moirang vanshon se bana tha (jinhe 'Pancha Bishnupriya' kaha jata hai). Samay ke saath, yeh do samuday ek-dusre se alag ho gaye lekin unki jadien ek hi purvajon se judi rahi.

### Divya Ashirwad aur Anant Vaada
Khumal Puran Mahadev (Lord Shiva) ke ek pavitra vaade ke saath samapt hota hai: Jo bhi is pavitra granth ko apne ghar mein rakhega, iski pooja karega, ya Shukrawar aur Raviwar ko ise bhakti se sunega, woh la-ilaaj bimariyon se bacha rahega, aur uske ghar mein dhan, samriddhi aur shanti ki varsha hogi.

Is tarah Khumal Puran ki gatha samapt hoti hai—divya shuruat, bahaduri, dukhad dhokha aur ant mein adhyatmik punarjanm ki kahani. Yeh un sabhi ke liye ek margdarshak hai jo apne purvajon ko Khumal vansh se jodte hain.
        `
      },
      bn: {
        title: 'নতুন যুগ—মৈতৈ এবং বিষ্ণুপ্রিয়াদের জন্ম',
        content: `
# নতুন যুগ—মৈতৈ এবং বিষ্ণুপ্রিয়াদের জন্ম

### খুমল অটলের উত্তরাধিকার এবং নতুন বংশের উদয়
খুমল রাজ্যের করুণ পতনের পর, খুমল অটল—যিনি বিশ্বাসঘাতকতার মাধ্যমে নিজের বংশের ধ্বংস ডেকে এনেছিলেন—বিজয়ী মৈতৈদের মধ্যে আশ্রয় নেন। তিনি এবং তাঁর বংশধররা মৈতৈ সমাজে মিশে যান, যেখানে তাঁদের রক্তধারা দুটি বিশিষ্ট এবং সম্মানিত সামাজিক গোষ্ঠীর জন্ম দেয়:
* **হওবাম গোষ্ঠী**: অটলের পুত্র হওবার বংশধর, যাঁর জন্ম হয়েছিল একজন পাহাড়ি মানুষের পরিবারে।
* **ঙাংবাম গোষ্ঠী**: অটলের পুত্র ঙাংবার বংশধর, যাঁর নাম রাখা হয়েছিল কারণ তাঁর জন্ম হয়েছিল সূর্যোদয়ের প্রথম লাল রশ্মির মুহূর্তে—যা একটি ঐশ্বরিক আশীর্বাদ হিসেবে গণ্য হয়েছিল।

এই বংশধারাগুলি খুমল ঐতিহ্যের উপাদানগুলিকে এগিয়ে নিয়ে যায় এবং মৈতৈ পরিচয়ের সাথে মিশে যায়, যদিও তারা তাদের পূর্বপুরুষদের মর্যাদার স্মৃতি ধরে রাখে।

### রাজা গরিব নেওয়াজের শাসন এবং খুমল সম্মানের পুনরুদ্ধার
বহু প্রজন্ম অতিবাহিত হওয়ার পর পরাক্রমশালী রাজা গরিব নেওয়াজ (যিনি পামহৈবা বা গোপাল সিং নামেও পরিচিত) সিংহাসনে আরোহণ করেন, যিনি ১৭০৯ থেকে ১৭৪৮ খ্রিস্টাব্দ পর্যন্ত মণিপুর শাসন করেছিলেন। এক রাতে রাজা একটি গভীর ঐশ্বরিক দর্শন লাভ করেন। পূর্বপুরুষদের দেবতা পাখাংবা তাঁর স্বপ্নে আবির্ভূত হন। পাখাংবা রাজাকে নির্দেশ দেন যে, তাঁর শাসন যদি সত্যই শান্তিপূর্ণ এবং বৈধ হতে হয়, তবে প্রাচীন খুমল রাজবংশের একজন বংশধরকে তাঁর রাজ্যাভিষেক অনুষ্ঠানে তাঁর মাথায় পবিত্র জল ছিটিয়ে দেওয়ার আচার সম্পন্ন করতে হবে।

এই স্বর্গীয় আদেশ পালন করতে রাজা একজন বংশধরকে খুঁজে বের করেন। তিনি মাইমুকে খুঁজে পান, যিনি ছিলেন খুমল বংশের একজন সরাসরি উত্তরাধিকারী। মাইমুকে রাজকীয় সম্মানে রাজধানীতে নিয়ে আসা হয়: হাতির পিঠে বসিয়ে এবং একটি বিশাল 'চং' (একটি বড় রাজকীয় ছাতা) দিয়ে ছায়া প্রদান করে। এই মুহূর্ত থেকে তিনি **'মাইমুচংখালবা'** ("যিনি চং পেয়েছেন") উপাধি লাভ করেন। জীবিত খুমলরা এই স্বীকৃতিতে আনন্দিত হয়, একে তাদের বংশের মর্যাদার আংশিক পুনরুদ্ধার হিসেবে দেখে।

### বৈষ্ণবধর্মের আগমন এবং মহান ধর্মীয় বিভাজন
গরিব নেওয়াজের শাসনামলে শ্রদ্ধেয় প্রচারক সান্তা দাস মহাপ্রভুর আগমনে রাজ্যে একটি গুরুত্বপূর্ণ ধর্মীয় পরিবর্তন আসে। তিনি সিলেটের (বর্তমান বাংলাদেশ) একজন বৈষ্ণব সাধক ছিলেন যিনি ভগবান বিষ্ণুর ভক্তির প্রচার করেছিলেন।

সাধু একটি আনুষ্ঠানিক 'শুদ্ধিকরণ' আচার প্রবর্তন করেন: সমস্ত প্রজাকে পবিত্র 'নংখ্রাং ট্যাঙ্ক'-এ স্নান করতে এবং নতুন ধর্ম গ্রহণ করতে বলা হয়। এটি মণিপুরে বৈষ্ণবধর্মকে রাষ্ট্রীয় ধর্ম হিসেবে গ্রহণের সূচনা করে।

জনগণ দুটি ভিন্ন উপায়ে এর প্রতিক্রিয়া জানায়, যা একটি স্থায়ী বিভাজনের দিকে নিয়ে যায়:
* **মৈতৈ**: সংখ্যাগরিষ্ঠরা গোঁসাইয়ের নির্দেশ অনুসরণ করে স্নান ও প্রায়শ্চিত্তে অংশ নেয়। তারা 'মণিপুরি বৈষ্ণবধর্মের' প্রধান অনুসারী হয়ে ওঠে।
* **বিষ্ণুপ্রিয়া**: খুমল বংশধর (মাইমুচংখালবা) এবং তাঁর অনুসারীরা শ্রদ্ধার সাথে এই শুদ্ধিকরণ প্রত্যাখ্যান করেন। তাঁরা যুক্তি দেন যে তাঁদের পূর্বপুরুষরা দীর্ঘকাল ধরে বিষ্ণুর শুদ্ধ ভক্ত ছিলেন এবং তাঁদের নতুন করে "শুদ্ধিকরণের" প্রয়োজন নেই। তাঁরা সরাসরি বিষ্ণু ভক্তির দীক্ষা প্রার্থনা করেন।

তাঁদের আন্তরিকতা ও বংশমর্যাদায় মুগ্ধ হয়ে গোঁসাই তাঁদের **'বিষ্ণুপ্রিয়া'** (বিষ্ণুর প্রিয়) নামে ভূষিত করেন। এই গোষ্ঠীটি মূলত খুমল, অংগম, লুয়াং এবং মৈরাং বংশের অবশিষ্টাংশ থেকে গঠিত হয়েছিল (যাদের একত্রে 'পঞ্চ বিষ্ণুপ্রিয়া' বলা হয়)। সময়ের সাথে সাথে এই দুই সম্প্রদায় একে অপরের থেকে আলাদা হয়ে যায় কিন্তু তাদের শিকড় একই পূর্বপুরুষদের সাথে যুক্ত থাকে।

### ঐশ্বরিক আশীর্বাদ এবং চিরন্তন প্রতিশ্রুতি
খুমল পুরাণ মহাদেব (ভগবান শিব) স্বয়ং একটি পবিত্র আশ্বাসের মাধ্যমে শেষ হয়: যে কেউ এই পবিত্র গ্রন্থটি তাদের ঘরে রাখবে, পূজা করবে বা শুক্রবার ও রবিবার ভক্তির সাথে এর পাঠ শ্রবণ করবে, তারা দুরারোগ্য ব্যাধি থেকে রক্ষা পাবে এবং তাদের পরিবারে ধন-সম্পদ, সমৃদ্ধি ও শান্তি উপচে পড়বে।

এইভাবেই খুমল পুরাণের কাহিনী সমাপ্ত হয়—ঐশ্বরিক শুরু, বীরত্ব, করুণ বিশ্বাসঘাতকতা এবং আধ্যাত্মিক পুনর্জন্মের এক মহাকাব্য। এটি খুমল বংশের বংশধরদের জন্য ঐতিহাসিক স্মৃতি এবং ভক্তিমূলক নির্দেশিকা হিসেবে কাজ করে।
        `
      }
    }
  },
  {
    id: 'highlights',
    translations: {
      en: {
        title: 'Highlights: Khumal Puran Summary',
        content: `
# Highlights of the Khumal Puran

### 1. Divine Origins and Lineage
- The story begins with the **Mahabharata connection**: **Arjuna** marries **Chitrangada** → their son **Babruvahana** → his son **Dattamani** (very religious, renounces the throne for forest penance).
- Dattamani hands over the kingdom to his minister **Phaiju Mahendra** and retires to the forest with his wife **Jutheswari**. They have a son named **Atia Guru** (also called Likla Khomba).
- Atia Guru receives divine education from **Mahadev (Lord Shiva)** in warfare and meditation.
- Miracle of the **'Yaibung'** (small magical drum): While cutting chhan grass, Atia Guru sees a crow (incarnation of **Lord Vishnu**) revive the cut grass by playing the drum. He catches the crow, which gifts him the yaibung in exchange for freedom.
- Using the yaibung, Atia Guru creates a vast kingdom, army, ministers, wealth, and prosperity instantly by playing it.
- Atia Guru humbly refuses to take back his father’s old kingdom from Phaiju Mahendra and marries his daughter **Savirei Panthoibi**.
- Atia Guru has **six sons** from five wives, each with divine origins (roots of the seven salai/clans):
  - **Senamahi** and **Konthok Konsil** (sons of Savirei Panthoibi) — incarnations of **Anantadeva**.
  - **Mangang Guru** (son of Promila).
  - **Luang Guru** (son of Urmila) — incarnation of **Surya (Sun God)**.
  - **Angom** and **Mairang/Moirang** (sons of Leisang Khombi and Changning Khombi).
- Coronation test: Sons must circle the world seven times; the youngest **Konthok Konsil** follows his mother Savirei’s advice — circles his father and throne seven times (since father = world). Atia Guru names him **Pakhangba** (“one who knows his father”) and crowns him king.
- Divine plan: **Mahadev (Shiva)** incarnates as **Khumal Guru** (son of Pakhangba and queen Suchitra). **Goddess Durga** incarnates as **Nongpok Leima Panthaibi** (daughter of Indra and Gandharva girl Malang).

### 2. Golden Age and Pakhangba’s Rule
- **Khumal Guru** + **Panthoibi** marry → birth of the **Laisram** clan (writer Nabakhendra belongs to this lineage).
- **Pakhangba** rules as king of the Meiteis with strong ties to the Khumal kingdom.
- Pakhangba demands daily sacrifice of **108 lives** from the Khumal King.
- The peaceful Khumal King refuses to kill his people/animals → Pakhangba hands over the throne (**Gadi**) to the Khumal King and departs from the human realm, transforming into his pure divine spirit form.
- Khumal kingdom remains prosperous for a while but becomes vulnerable without Pakhangba’s physical protection.
- Legendary warriors emerge, e.g., **Kiyamba** (originally Taurangchao) — known for instilling terror in enemies and maintaining Khumal prestige.

### 3. Betrayal and Downfall
- Internal conflict: **Khumal Atal** (brother of the Khumal King) fears being killed by his brother, flees to the Meitei kingdom, and conspires with the Meitei King to attack Khumal.
- Atal reveals the secret: As long as the **yaibung** drum is with the Khumal King, no one can defeat him. He steals the drum and gives it to the Meiteis.
- Meiteis attack three times but are defeated each time (even without the drum, Khumals are very strong).
- Atal gives more advice:
  - Form an alliance with **Moirang** kingdom (due to existing tension with Khumals).
  - Khumals go mad if they consume juice/sap from **silk-cotton trees (semal/tera)**.
- Strategy: Meitei-Moirang forces cut silk-cotton trees and throw them into the upstream river → Khumal drinking water gets contaminated → mass madness.
- In madness:
  - Soldiers board boats but forget to untie ropes.
  - Row all night in circles.
  - Drag boats over dry land covered in white sanna grass, thinking it is water.
  - Eventually fight among themselves.
- Meitei-Moirang army arrives, finds Khumal forces destroyed. The Khumal King is killed.
- Atal sees his brother’s body and laments loudly → his identity as a Khumal is revealed → tragic end of Khumal rule.

### 4. New Era and the Birth of Meiteis & Bishnupriyas
- After the fall, **Khumal Atal** and his sons settle among the Meiteis.
- Two prominent groups emerge from his lineage:
  - **Hawbam** group (descendants of son Hawba, born in a hillman’s house).
  - **Ngangbam** group (descendants of son Ngangba, born at sunrise with red rays).
  - Both considered high-class among Meiteis.
- Later, King **Garib Niwaj** (Pamheiba, ruled 1709–1748) has a dream: **Pakhangba** tells him to have a Khumal royal descendant sprinkle water on his head during coronation for peaceful rule.
- **Maimu** (Khumal descendant) is brought with royal honor (on elephant under Chong umbrella) → named **Maimuchongkhalba**.
- Religious transformation: **Santa Das Mahapurush** (Santadas Gosai / Shantidas Gosai) introduces Vaishnavism.
- He requires **shuddhikaran** (purification): bath in **Nongkhrang Tank** + penance for initiation.
- The population divides:
  - **Meiteis**: Those who follow the Gosai, take the bath, and undergo penance.
  - **Bishnupriyas**: Khumal leader (Maimuchongkhalba) and followers refuse the bath, saying their ancestors were already pure Vishnu devotees. They request direct initiation into the Vishnu cult. The Gosai names them **Bishnupriyas** (“beloved of Vishnu”).
- This creates a permanent social and religious rift between the two groups, even though they share common ancient ancestors.
- The Puran ends with **Mahadev’s blessing**: Anyone who keeps the Khumal Puran at home, worships it, or listens to it on Fridays and Sundays will be protected from incurable diseases and blessed with wealth and prosperity.

### Overall Key Themes & Significance
- Divine lineage tracing back to **Mahabharata** (Arjuna) and Aryan-Indo roots (especially in Bishnupriya tradition).
- **Yaibung** as the central symbol of divine protection and creative power.
- **Pakhangba** as the wise, father-knowing divine king.
- Rise and tragic fall of the **Khumal clan** through betrayal and cunning.
- 18th-century religious split during **Garib Niwaj’s** reign and Vaishnavite conversion, leading to the distinct **Meitei** and **Bishnupriya** identities (Pancha Bishnupriyas: Khumal, Moirang, Angom, Luwang, Mangang).
- The Khumal Puran serves as a sacred text preserving Bishnupriya heritage, clan pride, and devotional promise.
`
      },
      hinglish: {
        title: 'Highlights: Khumal Puran ka Saar',
        content: `
# Khumal Puran ke Highlights

### 1. Divya Utpatti aur Vansh
- Kahani **Mahabharata connection** se shuru hoti hai: **Arjuna** ka vivah **Chitrangada** se hota hai → unka putra **Babruvahana** → uska putra **Dattamani** (bahut dharmik, van mein tapasya ke liye singhasan tyag deta hai).
- Dattamani apna rajya apne mantri **Phaiju Mahendra** ko saunp deta hai aur apni patni **Jutheswari** ke saath van mein chala jata hai. Unka ek putra hota hai jiska naam **Atia Guru** (jise Likla Khomba bhi kaha jata hai) hai.
- Atia Guru ko **Mahadev (Lord Shiva)** se yuddh aur dhyan mein divya shiksha milti hai.
- **'Yaibung'** (chhota jadui dhol) ka chamatkar: Chhan ghaas kaat-te samay, Atia Guru ek kauve (jo **Lord Vishnu** ka avtar tha) ko dhol bajakar kati hui ghaas ko punarjeevit karte hue dekhte hain. Woh kauve ko pakad lete hain, jo azadi ke badle mein unhe yaibung uphar mein deta hai.
- Yaibung ka upyog karke, Atia Guru dhol bajakar turant ek vishal rajya, sena, mantri, dhan aur samriddhi bana lete hain.
- Atia Guru vinamrata se Phaiju Mahendra se apne pita ka purana rajya wapas lene se inkar kar dete hain aur unki beti **Savirei Panthoibi** se vivah kar lete hain.
- Atia Guru ke paanch patniyon se **chheh putra** hote hain, jinmein se pratyek ki divya utpatti hai (saat salai/kulon ki jadein):
  - **Senamahi** aur **Konthok Konsil** (Savirei Panthoibi ke putra) — **Anantadeva** ke avtar.
  - **Mangang Guru** (Promila ka putra).
  - **Luang Guru** (Urmila ka putra) — **Surya (Sun God)** ke avtar.
  - **Angom** aur **Mairang/Moirang** (Leisang Khombi aur Changning Khombi ke putra).
- Coronation test: Putron ko duniya ke saat chakkar lagane honge; sabse chhota **Konthok Konsil** apni mata Savirei ki salah manta hai — apne pita aur singhasan ke saat chakkar lagata hai (kyunki pita = duniya). Atia Guru uska naam **Pakhangba** (“woh jo apne pita ko janta hai”) rakhte hain aur use raja banate hain.
- Divya yojna: **Mahadev (Shiva)** **Khumal Guru** (Pakhangba aur rani Suchitra ke putra) ke roop mein avtar lete hain. **Goddess Durga** **Nongpok Leima Panthaibi** (Indra aur gandharva kanya Malang ki beti) ke roop mein avtar leti hain.

### 2. Swarnim Yug aur Pakhangba ka Shasan
- **Khumal Guru** + **Panthoibi** vivah karte hain → **Laisram** kul ka janm (lekhak Nabakhendra isi vansh se hain).
- **Pakhangba** Meiteis ke raja ke roop mein shasan karte hain aur Khumal rajya ke saath mazboot sambandh banaye rakhte hain.
- Pakhangba Khumal Raja se rozana **108 balidaan** ki maang karte hain.
- Shantipriya Khumal Raja apne logon/janvaron ko maarne se inkar kar deta hai → Pakhangba singhasan (**Gadi**) Khumal Raja ko saunp dete hain aur manav lok se vida lekar apne shuddh divya aatma roop mein parivartit ho jate hain.
- Khumal rajya kuch samay tak samriddh rehta hai lekin Pakhangba ki sharirik suraksha ke bina kamzor ho jata hai.
- Mahan yoddha ubharte hain, jaise **Kiyamba** (mool naam Taurangchao) — dushmanon mein darr paida karne aur Khumal pratishtha banaye rakhne ke liye jane jate hain.

### 3. Vishwasghat aur Patan
- Aantrik sangharsh: **Khumal Atal** (Khumal Raja ka bhai) apne bhai dwara maare jane ke darr se Meitei rajya mein bhaag jata hai, aur Khumal par hamla karne ke liye Meitei Raja ke saath saazish karta hai.
- Atal rahasya batata hai: Jab tak **yaibung** dhol Khumal Raja ke paas hai, koi use hara nahi sakta. Woh dhol chura leta hai aur Meiteis ko de deta hai.
- Meiteis teen baar hamla karte hain lekin har baar haar jate hain (dhol ke bina bhi, Khumals bahut mazboot hain).
- Atal aur salah deta hai:
  - **Moirang** rajya ke saath gathbandhan banayein (Khumals ke saath purani tanav ke karan).
  - Agar Khumals **silk-cotton trees (semal/tera)** ka ras peete hain toh woh pagal ho jate hain.
- Strategy: Meitei-Moirang sena silk-cotton ke ped kaat-kar nadi mein phenk deti hai → Khumal ka peene ka pani dushit ho jata hai → sab pagal ho jate hain.
- Pagalpan mein:
  - Sainik naav par chadhte hain lekin rassi kholna bhool jate hain.
  - Poori raat gol-gol naav chalate hain.
  - Safed sanna ghaas se dhaki sookhi zameen par naav kheenchte hain, yeh sochkar ki woh pani hai.
  - Aakhir mein aapas mein hi ladne lagte hain.
- Meitei-Moirang sena pahunchti hai, Khumal sena ko nasht pati hai. Khumal Raja maara jata hai.
- Atal apne bhai ka shareer dekhta hai aur zor-zor se vilap karta hai → uski pehchan ek Khumal ke roop mein ujagar ho jati hai → Khumal shasan ka dukhad ant.

### 4. Naya Yug aur Meiteis aur Bishnupriyas ka Janm
- Patan ke baad, **Khumal Atal** aur uske putra Meiteis ke beech bas jate hain.
- Uske vansh se do pramukh samuh ubharte hain:
  - **Hawbam** samuh (putra Hawba ke vanshaj, jo ek pahadi ke ghar mein janma tha).
  - **Ngangbam** samuh (putra Ngangba ke vanshaj, jo suryoday ke samay lal kirno ke saath janma tha).
  - Dono Meiteis mein uchch-vargiya mane jate hain.
- Baad mein, Raja **Garib Niwaj** (Pamheiba, shasan 1709–1748) ko ek sapna aata hai: **Pakhangba** unhe shantipurna shasan ke liye rajyabhishek ke dauran ek Khumal rajvanshi se apne sir par pani chhidakne ke liye kehte hain.
- **Maimu** (Khumal vanshaj) ko rajkiya samman ke saath laya jata hai (hathi par Chong chhatri ke neeche) → naam **Maimuchongkhalba** rakha jata hai.
- Dharmik parivartan: **Santa Das Mahapurush** (Santadas Gosai / Shantidas Gosai) Vaishnavism ka parichay dete hain.
- Woh **shuddhikaran** (pavitrikaran) ki maang karte hain: **Nongkhrang Tank** mein snaan + diksha ke liye prayashchit.
- Jansankhya vibhajit ho jati hai:
  - **Meiteis**: Woh jo Gosai ka anusaran karte hain, snaan karte hain, aur prayashchit karte hain.
  - **Bishnupriyas**: Khumal neta (Maimuchongkhalba) aur unke anuyayi snaan se inkar kar dete hain, yeh kehte hue ki unke purvaj pehle se hi shuddh Vishnu bhakt the. Woh Vishnu panth mein seedhi diksha ki maang karte hain. Gosai unhe **Bishnupriyas** (“Vishnu ke priya”) naam dete hain.
- Yeh dono samuhon ke beech ek sthayi samajik aur dharmik darar paida karta hai, bhale hi unke purvaj ek hi hon.
- Puran **Mahadev ke aashirwad** ke saath samapt hota hai: Jo koi bhi Khumal Puran ko ghar mein rakhega, uski pooja karega, ya Shukravar aur Ravivar ko ise sunega, woh asadhya rogon se surakshit rahega aur dhan-samriddhi se bharpoor rahega.

### Overall Key Themes & Significance
- Divya vanshavali jo **Mahabharata** (Arjuna) aur Aryan-Indo mool se judi hai (vishesh roop se Bishnupriya parampara mein).
- **Yaibung** divya suraksha aur srijanatmak shakti ka kendriya prateek.
- **Pakhangba** ek buddhiman, pita ko janne wale divya raja.
- Vishwasghat aur chaturayi ke madhyam se **Khumal kul** ka utthan aur dukhad patan.
- 18vi sadi ka dharmik vibhajan **Garib Niwaj** ke shasan ke dauran aur Vaishnavite parivartan, jo alag **Meitei** aur **Bishnupriya** pehchan ki or le gaya (Pancha Bishnupriyas: Khumal, Moirang, Angom, Luwang, Mangang).
- Khumal Puran ek pavitra granth ke roop mein Bishnupriya virasat, kul garv aur bhakti ke vaade ko surakshit rakhta hai.
`
      },
      bn: {
        title: 'হাইলাইটস: খুমল পুরাণের সারাংশ',
        content: `
# খুমল পুরাণের হাইলাইটস

### ১. ঐশ্বরিক উৎস এবং বংশধারা
- গল্পটি শুরু হয় **মহাভারতের সংযোগ** দিয়ে: **অর্জুন** **চিত্রাঙ্গদাকে** বিবাহ করেন → তাঁদের পুত্র **বভ্রুবাহন** → তাঁর পুত্র **দত্তামণি** (অত্যন্ত ধার্মিক, বনবাসে তপস্যার জন্য সিংহাসন ত্যাগ করেন)।
- দত্তামণি তাঁর মন্ত্রী **ফাইজূ মহেন্দ্রের** হাতে রাজ্য তুলে দিয়ে স্ত্রী **জুথেশ্বরীর** সাথে বনে চলে যান। তাঁদের একটি পুত্র হয় যার নাম **অতিয়া গুরু** (যাঁকে লিকলা খোম্বাও বলা হয়)।
- অতিয়া গুরু **মহাদেব (ভগবান শিব)**-এর কাছ থেকে যুদ্ধবিদ্যা এবং ধ্যানে ঐশ্বরিক শিক্ষা লাভ করেন।
- **'য়াইবুং'** (ছোট জাদুকরী ঢোল)-এর অলৌকিক ঘটনা: ছন ঘাস কাটার সময়, অতিয়া গুরু একটি কাককে (**ভগবান বিষ্ণুর** অবতার) ঢোল বাজিয়ে কাটা ঘাস পুনর্জীবিত করতে দেখেন। তিনি কাকটিকে ধরেন, যা মুক্তির বিনিময়ে তাঁকে য়াইবুং উপহার দেয়।
- য়াইবুং ব্যবহার করে, অতিয়া গুরু ঢোল বাজিয়ে মুহূর্তের মধ্যে একটি বিশাল রাজ্য, সেনাবাহিনী, মন্ত্রী, সম্পদ এবং সমৃদ্ধি তৈরি করেন।
- অতিয়া গুরু বিনম্রভাবে ফাইজূ মহেন্দ্রের কাছ থেকে তাঁর পিতার পুরনো রাজ্য ফিরিয়ে নিতে অস্বীকার করেন এবং তাঁর কন্যা **সবিরেই পান্থোইবিকে** বিবাহ করেন।
- অতিয়া গুরুর পাঁচ স্ত্রীর গর্ভে **ছয়টি পুত্র** সন্তান জন্ম নেয়, যাদের প্রত্যেকের ঐশ্বরিক উৎস রয়েছে (সাত সালাই/গোষ্ঠীর শিকড়):
  - **সেনামাহি** এবং **কোন্থোক কোন্সিল** (সবিরেই পান্থোইবির পুত্র) — **অনন্তদেবের** অবতার।
  - **মংগাং গুরু** (প্রোমিলার পুত্র)।
  - **লুয়াং গুরু** (উর্মিলার পুত্র) — **সূর্য দেবের** অবতার।
  - **অংগম** এবং **মৈরাং/মইরাং** (লৈসাং খোম্বি এবং চাংনিং খোম্বির পুত্র)।
- রাজ্যাভিষেকের পরীক্ষা: পুত্রদের সাতবার পৃথিবী প্রদক্ষিণ করতে হবে; কনিষ্ঠ পুত্র **কোন্থোক কোন্সিল** তাঁর মা সবিরেই-এর পরামর্শ মেনে চলেন — তাঁর পিতা এবং সিংহাসনকে সাতবার প্রদক্ষিণ করেন (যেহেতু পিতা = পৃথিবী)। অতিয়া গুরু তাঁর নাম রাখেন **পাখাংবা** (“যিনি তাঁর পিতাকে চেনেন”) এবং তাঁকে রাজা হিসেবে অভিষিক্ত করেন।
- ঐশ্বরিক পরিকল্পনা: **মহাদেব (শিব)** **খুমল গুরু** (পাখাংবা এবং রাণী সুচিত্রার পুত্র) হিসেবে অবতার গ্রহণ করেন। **দেবী দুর্গা** **নংপোক লৈমা পান্থৈবি** (ইন্দ্র এবং গন্ধর্ব কন্যা মালং-এর কন্যা) হিসেবে অবতার গ্রহণ করেন।

### ২. স্বর্ণযুগ এবং পাখাংবার শাসন
- **খুমল গুরু** + **পান্থৈবি** বিবাহ করেন → **লাইশ্রম** গোষ্ঠীর জন্ম (লেখক নবকেন্দ্র এই বংশের অন্তর্ভুক্ত)।
- **পাখাংবা** মৈতৈদের রাজা হিসেবে শাসন করেন এবং খুমল রাজ্যের সাথে সুসম্পর্ক বজায় রাখেন।
- পাখাংবা খুমল রাজার কাছ থেকে প্রতিদিন **১০৮টি প্রাণের** বলি দাবি করেন।
- শান্তিকামী খুমল রাজা তাঁর প্রজাদের/পশুদের হত্যা করতে অস্বীকার করেন → পাখাংবা খুমল রাজার হাতে সিংহাসন (**গদি**) তুলে দিয়ে মানব জগত থেকে বিদায় নেন এবং তাঁর বিশুদ্ধ ঐশ্বরিক আত্মা রূপে রূপান্তরিত হন।
- খুমল রাজ্য কিছুকাল সমৃদ্ধ থাকে কিন্তু পাখাংবার শারীরিক সুরক্ষা ছাড়া দুর্বল হয়ে পড়ে।
- কিংবদন্তি যোদ্ধাদের উত্থান ঘটে, যেমন **কিয়ম্বা** (আসল নাম তৌরাংচাও) — শত্রুদের মনে ত্রাস সৃষ্টি করার জন্য এবং খুমল মর্যাদা বজায় রাখার জন্য পরিচিত।

### ৩. বিশ্বাসঘাতকতা এবং পতন
- অভ্যন্তরীণ দ্বন্দ্ব: **খুমল অটল** (খুমল রাজার ভাই) তাঁর ভাইয়ের হাতে নিহত হওয়ার ভয়ে মৈতৈ রাজ্যে পালিয়ে যান এবং খুমল আক্রমণ করার জন্য মৈতৈ রাজার সাথে ষড়যন্ত্র করেন।
- অটল গোপন রহস্য ফাঁস করেন: যতক্ষণ **য়াইবুং** ঢোল খুমল রাজার কাছে থাকবে, কেউ তাঁকে হারাতে পারবে না। তিনি ঢোলটি চুরি করে মৈতৈদের দিয়ে দেন।
- মৈতৈরা তিনবার আক্রমণ করে কিন্তু প্রতিবারই পরাজিত হয় (ঢোল ছাড়াও খুমলরা অত্যন্ত শক্তিশালী ছিল)।
- অটল আরও পরামর্শ দেন:
  - **মইরাং** রাজ্যের সাথে জোট গঠন করুন (খুমলদের সাথে বিদ্যমান উত্তেজনার কারণে)।
  - খুমলরা যদি **শিমুল গাছের (semal/tera)** রস পান করে তবে তারা পাগল হয়ে যায়।
- কৌশল: মৈতৈ-মইরাং বাহিনী শিমুল গাছ কেটে নদীর উজানে ফেলে দেয় → খুমলদের পানীয় জল দূষিত হয়ে যায় → গণ-উন্মাদনা দেখা দেয়।
- উন্মাদনায়:
  - সৈন্যরা নৌকায় ওঠে কিন্তু দড়ি খুলতে ভুলে যায়।
  - সারারাত গোল হয়ে নৌকা চালায়।
  - সাদা সান্না ঘাসে ঢাকা শুকনো জমির ওপর দিয়ে নৌকা টানে, মনে করে ওটা জল।
  - শেষ পর্যন্ত নিজেদের মধ্যেই লড়াই শুরু করে।
- মৈতৈ-মইরাং সেনাবাহিনী পৌঁছে খুমল বাহিনীকে ধ্বংসপ্রাপ্ত অবস্থায় পায়। খুমল রাজা নিহত হন।
- অটল তাঁর ভাইয়ের মৃতদেহ দেখে উচ্চস্বরে বিলাপ করেন → তাঁর খুমল পরিচয় প্রকাশ হয়ে পড়ে → খুমল শাসনের করুণ সমাপ্তি।

### ৪. নতুন যুগ এবং মৈতৈ ও বিষ্ণুপ্রিয়াদের জন্ম
- পতনের পর, **খুমল অটল** এবং তাঁর পুত্ররা মৈতৈদের মধ্যে বসবাস শুরু করেন।
- তাঁর বংশ থেকে দুটি প্রধান গোষ্ঠী উদ্ভূত হয়:
  - **হওবাম** গোষ্ঠী (পুত্র হওবার বংশধর, যাঁর জন্ম হয়েছিল একজন পাহাড়ি মানুষের বাড়িতে)।
  - **ঙাংবাম** গোষ্ঠী (পুত্র ঙাংবার বংশধর, যাঁর জন্ম হয়েছিল সূর্যোদয়ের লাল রশ্মির সময়)।
  - উভয়ই মৈতৈদের মধ্যে উচ্চবংশীয় হিসেবে গণ্য।
- পরবর্তীতে, রাজা **গরিব নেওয়াজ** (পামহৈবা, শাসন ১৭০৯–১৭৪৮) একটি স্বপ্ন দেখেন: **পাখাংবা** তাঁকে বলেন যে তাঁর রাজ্যাভিষেকের সময় একজন খুমল রাজবংশধরকে দিয়ে তাঁর মাথায় জল ছিটিয়ে দিতে হবে যাতে শাসন শান্তিপূর্ণ হয়।
- **মাইমু** (খুমল বংশধর)-কে রাজকীয় সম্মানে আনা হয় (হাতির পিঠে চং ছাতার নিচে) → নাম দেওয়া হয় **মাইমুচংখালবা**।
- ধর্মীয় রূপান্তর: **শান্ত দাস মহাপুরুষ** (শান্তিদাস গোসাই) বৈষ্ণবধর্মের প্রবর্তন করেন।
- তিনি **শুদ্ধিকরণ** দাবি করেন: **নংখ্রাং ট্যাঙ্কে** স্নান + দীক্ষার জন্য প্রায়শ্চিত্ত।
- জনসংখ্যা বিভক্ত হয়ে পড়ে:
  - **মৈতৈ**: যারা গোসাইকে অনুসরণ করে, স্নান করে এবং প্রায়শ্চিত্ত করে।
  - **বিষ্ণুপ্রিয়া**: খুমল নেতা (মাইমুচংখালবা) এবং তাঁর অনুসারীরা স্নান করতে অস্বীকার করেন, এই বলে যে তাঁদের পূর্বপুরুষরা আগে থেকেই বিশুদ্ধ বিষ্ণু ভক্ত ছিলেন। তাঁরা সরাসরি বিষ্ণু ধর্মে দীক্ষার প্রার্থনা করেন। গোসাই তাঁদের **বিষ্ণুপ্রিয়া** (“বিষ্ণুর প্রিয়”) নাম দেন।
- এটি দুই গোষ্ঠীর মধ্যে একটি স্থায়ী সামাজিক ও ধর্মীয় বিভেদ সৃষ্টি করে, যদিও তাঁদের পূর্বপুরুষ একই।
- পুরাণটি **মহাদেবের আশীর্বাদের** মাধ্যমে শেষ হয়: যে কেউ খুমল পুরাণ বাড়িতে রাখবে, পূজা করবে বা শুক্রবার ও রবিবার এটি শ্রবণ করবে, তারা দুরারোগ্য ব্যাধি থেকে রক্ষা পাবে এবং ধন-সম্পদ ও সমৃদ্ধিতে ভরে উঠবে।

### সামগ্রিক মূল বিষয় এবং তাৎপর্য
- ঐশ্বরিক বংশধারা যা **মহাভারত** (অর্জুন) এবং আর্য-ইন্দো শিকড়ের সাথে যুক্ত (বিশেষ করে বিষ্ণুপ্রিয়া ঐতিহ্যে)।
- **য়াইবুং** ঐশ্বরিক সুরক্ষা এবং সৃজনশীল শক্তির কেন্দ্রীয় প্রতীক।
- **পাখাংবা** একজন জ্ঞানী, পিতাকে জানা ঐশ্বরিক রাজা।
- বিশ্বাসঘাতকতা এবং চতুরতার মাধ্যমে **খুমল গোষ্ঠীর** উত্থান এবং করুণ পতন।
- ১৮শ শতাব্দীতে **গরিব নেওয়াজের** শাসনামলে ধর্মীয় বিভাজন এবং বৈষ্ণব ধর্মান্তর, যা আলাদা **মৈতৈ** এবং **বিষ্ণুপ্রিয়া** পরিচয়ের দিকে নিয়ে যায় (পঞ্চ বিষ্ণুপ্রিয়া: খুমল, মইরাং, অংগম, লুয়াং, মংগাং)।
- খুমল পুরাণ একটি পবিত্র গ্রন্থ হিসেবে বিষ্ণুপ্রিয়া ঐতিহ্য, গোষ্ঠীর গর্ব এবং ভক্তির প্রতিশ্রুতি রক্ষা করে।
`
      }
    }
  }
];

// --- AI Service ---

export default function App() {
  const [view, setView] = useState<'cover' | 'reader'>('cover');
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [language, setLanguage] = useState<Language>('en');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentChapter = CHAPTERS[currentChapterIndex].translations[language];

  const handleSwipe = (event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold && currentChapterIndex < CHAPTERS.length - 1) {
      setCurrentChapterIndex(prev => prev + 1);
    } else if (info.offset.x > threshold && currentChapterIndex > 0) {
      setCurrentChapterIndex(prev => prev - 1);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentChapterIndex, language]);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'hinglish', label: 'Hinglish' }
  ];

  return (
    <div className="min-h-screen font-sans overflow-hidden flex flex-col relative">
      {/* Global Language Selector */}
      <div className="fixed top-4 right-4 z-[100] flex items-center gap-2">
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 bg-white/90 backdrop-blur-md border border-black/10 rounded-full shadow-lg text-[10px] font-bold uppercase tracking-widest text-black"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden xs:inline">{languages.find(l => l.code === language)?.label}</span>
            <span className="xs:hidden">{language.toUpperCase()}</span>
          </motion.button>

          <AnimatePresence>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsLangOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors",
                      language === lang.code ? "bg-black text-white" : "hover:bg-gray-50 text-gray-500"
                    )}
                  >
                    {lang.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'cover' ? (
          <motion.div 
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden"
          >
            {/* Background Image with Parallax-like effect */}
            <motion.div 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
              className="absolute inset-0 z-0"
            >
              <img 
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070" 
                alt="Sacred Mountains"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60 backdrop-blur-[1px]" />
            </motion.div>

            <div className="relative z-10 max-w-4xl">
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex justify-center gap-6 mb-12 opacity-0 pointer-events-none">
                  {/* Hidden but kept for layout if needed, or just removed */}
                </div>

                <motion.span 
                  initial={{ opacity: 0, letterSpacing: "0.1em" }}
                  animate={{ opacity: 1, letterSpacing: "0.4em" }}
                  transition={{ delay: 1, duration: 1.5 }}
                  className="text-[#e6dfcf] uppercase text-xs font-bold mb-6 block"
                >
                  {language === 'en' ? 'The Ancient Wisdom' : language === 'hinglish' ? 'Prachin Gyan' : 'প্রাচীন জ্ঞান'}
                </motion.span>

                <h1 className="font-display text-6xl md:text-[10rem] text-white mb-8 leading-[0.9] tracking-tighter font-black">
                  Khumel <br /> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#e6dfcf] to-white/50">
                    Puran
                  </span>
                </h1>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 1.5, duration: 1 }}
                  className="text-white text-lg md:text-2xl font-medium mb-12 max-w-2xl mx-auto leading-relaxed px-4"
                >
                  {language === 'en' 
                    ? '"A journey through the valleys of the soul, guided by the echoes of the mountain spirits."'
                    : language === 'hinglish'
                    ? '"Atma ki ghaatiyon ke madhyam se ek yatra, parvat aatmaon ki goonj dwara nirdeshit."'
                    : '"আত্মার উপত্যকার মধ্য দিয়ে একটি যাত্রা, পর্বত আত্মার প্রতিধ্বনি দ্বারা পরিচালিত।"'}
                </motion.p>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView('reader')}
                  className="group relative inline-flex items-center gap-4 px-8 py-4 md:px-12 md:py-5 bg-white text-black rounded-full font-bold text-base md:text-lg transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  {language === 'en' ? 'Open the Chronicle' : language === 'hinglish' ? 'Puran Kholein' : 'পুরাণ খুলুন'}
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-2" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="reader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-screen bg-[#fdfcf8]"
          >
            {/* Sidebar Navigation */}
            <AnimatePresence>
              {isSidebarOpen && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 lg:hidden"
                  />
                  <motion.aside
                    initial={{ x: -320 }}
                    animate={{ x: 0 }}
                    exit={{ x: -320 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed lg:relative inset-y-0 left-0 w-80 bg-white z-50 flex flex-col shadow-2xl lg:shadow-none"
                  >
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                      <div>
                        <h2 className="font-display text-lg md:text-xl font-black text-black tracking-tight">
                          KHUMEL PURAN
                        </h2>
                      </div>
                      <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <nav className="flex-1 overflow-y-auto p-4 md:p-6 space-y-1">
                      {CHAPTERS.map((chapter, idx) => (
                        <motion.button
                          key={chapter.id}
                          whileHover={{ x: 4 }}
                          onClick={() => {
                            setCurrentChapterIndex(idx);
                            setIsSidebarOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-4 py-2.5 rounded-xl transition-all flex items-center gap-3 group relative overflow-hidden",
                            currentChapterIndex === idx 
                              ? "bg-black text-white shadow-lg shadow-black/10" 
                              : chapter.id === 'highlights'
                                ? "bg-amber-50 text-amber-900 border border-amber-100 hover:bg-amber-100"
                                : "hover:bg-black/5 text-black/80"
                          )}
                        >
                          <span className="font-display font-medium leading-tight text-sm">{chapter.translations[language].title}</span>
                          {chapter.id === 'highlights' && currentChapterIndex !== idx && (
                            <div className="absolute top-0 right-0 h-full w-1 bg-amber-400" />
                          )}
                        </motion.button>
                      ))}
                    </nav>
                    <div className="p-4 text-center">
                      <p className="text-[7px] font-normal text-gray-400 uppercase tracking-widest">Digital Edition v1.0.4</p>
                    </div>
                  </motion.aside>
                </>
              )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col relative min-w-0 bg-[#fdfcf8]">
              {/* Header */}
              <header className="h-20 glass sticky top-0 z-30 flex flex-col">
                <div className="flex-1 flex items-center justify-between px-4 md:px-6">
                  <div className="flex items-center gap-4 md:gap-6">
                    <button 
                      onClick={() => setIsSidebarOpen(true)}
                      className="p-3 hover:bg-black/5 rounded-xl transition-all active:scale-90"
                    >
                      <Menu className="w-6 h-6" />
                    </button>
                    <div className="hidden sm:block">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-0.5">
                        {language === 'en' ? 'Currently Reading' : language === 'hinglish' ? 'Abhi Padh Rahe Hain' : 'এখন পড়ছি'}
                      </p>
                      <h3 className="font-display font-black text-sm tracking-tight">{currentChapter.title}</h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 md:gap-4 pr-16 md:pr-20">
                    <button 
                      onClick={() => setView('cover')}
                      className="p-3 hover:bg-black/5 rounded-xl transition-all"
                      title="Back to Cover"
                    >
                      <BookOpen className="w-6 h-6" />
                    </button>
                  </div>
                </div>
                {/* Progress Bar */}
                <div className="h-1 w-full bg-black/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentChapterIndex + 1) / CHAPTERS.length) * 100}%` }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="h-full bg-black"
                  />
                </div>
              </header>

              {/* Reader View */}
              <motion.div 
                ref={scrollRef}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={handleSwipe}
                className="flex-1 overflow-y-auto scroll-smooth cursor-grab active:cursor-grabbing"
              >
                <div className="max-w-4xl mx-auto px-5 pt-4 pb-10 md:pt-8 md:pb-24">
                  <motion.div
                    key={`${currentChapterIndex}-${language}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="markdown-body"
                  >
                    <Markdown>{currentChapter.content}</Markdown>
                  </motion.div>
                </div>
              </motion.div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
