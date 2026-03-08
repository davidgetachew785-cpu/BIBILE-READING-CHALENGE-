/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  BookOpen, 
  Settings, 
  Calendar, 
  CheckCircle2, 
  Target, 
  Pencil, 
  Sword,
  ChevronRight,
  Download,
  ShieldCheck,
  Flame,
  MessageSquare,
  History,
  Compass,
  Layout,
  Music,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import Markdown from 'react-markdown';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// --- Constants & Data ---

const BACKGROUND_CONTENT = `
### 📖 ታሪካዊ ዳራ
የ1ኛ እና 2ኛ ሳሙኤል ታሪካዊ ዳራ በሳሙኤል የተገለጠው የመሳፍንት ዘመን ማብቂያ እና በሳኦልና በዳዊት የተገለጠው መለኮታዊ ንግሥና መባቻ ነው። ከሙሴ በኋላ ከነበሩት ታላላቅ ነቢያት አንዱ የሆነው ሳሙኤል የመጨረሻው መስፍን ሆኖ ያገለገለ ሲሆን ከመሳፍንት አገዛዝ ወደ ንግሥና የተደረገውን ሽግግር አመቻችቷል። በ1ኛ እና 2ኛ ሳሙኤል ውስጥ የተካተተው የጊዜ ገደብ በትክክል ሊገለጽ ባይችልም በግምት 150 ዓመታትን ይሸፍናል።

### 📜 አጠቃላይ እይታ
መጀመሪያ ላይ አንድ መጽሐፍ የነበሩት አንደኛ እና ሁለተኛ ሳሙኤል የእስራኤል የተባበረ ንግሥና አጀማመርን የዘመን ቅደም ተከተል መዝገብ የሚያቀርቡ ሲሆን የታላቁን ንጉሥ ዳዊትን ሕይወትም ይዘግባሉ። ሁለቱ የሳሙኤል መጻሕፍት መጀመሪያ ላይ አንድ መጽሐፍ ነበሩ (በማሶሬቶች "የሳሙኤል መጽሐፍ" ተብለው የተሰየሙ)። የእስክንድርያ አይሁዶች ሳሙኤልን እና ነገሥታትን በአራት "የመንግሥታት" መጻሕፍት መልክ አንድ ላይ አምጥተዋቸዋል። የላቲን ቩልጌት እንደገና በባህላዊው ክፍፍል መሠረት ለያያቸው። ሳሙኤልን በሁለት ክፍሎች (1ኛ እና 2ኛ ሳሙኤል) መከፈል ለመጀመሪያ ጊዜ በ1516 በቬኒስ አታሚ አስተዋወቀ። መጽሐፉ በመጀመሪያዎቹ ትረካዎች ውስጥ በዋና ገጸ-ባህሪው በሳሙኤል ስም የተሰየመ ሲሆን ሳኦልን እና ዳዊትን በመቀባት ረገድ ትልቅ ሚና ተጫውቷል።

ታሪኩ የሚጀምረው በእስራኤል ታሪክ ዝቅተኛ ደረጃ ላይ ሲሆን ይህም ክህነቱ እንኳ ሳይቀር በሙስና በተበላሸበት ወቅት ነው (1 ሳሙ 2፡12-17) እና የሚያበቃውም ለሰሎሞን በተላለፈው የተባበረ ንግሥና የእስራኤል ወታደራዊ እና ፖለቲካዊ ኃይል ከፍተኛ ደረጃ ላይ በደረሰበት እና የዳዊት ሥርወ መንግሥት ሕጋዊ በሆነበት ወቅት ነው። በዳዊት ሥር የኤዶም፣ የሞዓብ፣ የአሞን እና የሶርያ አገሮች ተሸንፈው የእስራኤል መንግሥት ወታደራዊ እና ፖለቲካዊ ኃይሉ ከፍተኛ ደረጃ ላይ ደርሷል፤ እግዚአብሔርም ከዳዊት ጋር የገባው ቃል ኪዳን (2 ሳሙ 7) የዳዊትን ስም እና ቤት በእስራኤል ታሪክ ውስጥ ለዘላለም አጽንቷል።

የዳዊት ችግሮች የጀመሩት ከቤርሳቤህ ጋር በሠራው ታላቅ ኃጢአት ነው (2 ሳሙ 11-12)። የዳዊት ኃጢአት ይቅር ተብሏል፣ ነገር ግን እግዚአብሔር የክፉ ድርጊቱን የማይቀር መዘዝ እንዲቀበል ወስኗል (2 ሳሙ 12፡14)። ስለዚህ ዳዊት በቀሪው ሕይወቱ የቤተሰብ ችግሮች ያጋጥሙታል፣ ይህም የኃጢአት አስከፊ መገለጫዎችን (ግድያ እና ጥቃትን) ጨምሮ ዳዊት ከልጁ እንዲሸሽ እና ኢየሩሳሌምን ለቆ እንዲወጣ አድርጎታል (2 ሳሙ 15-16)። መጽሐፉ የዳዊትን ኃያላን ሰዎች ዝርዝር እና ለጌታ ማዳን የቀረበ የምስጋና መዝሙርን በሚያካትት ተጨማሪ (ምዕራፍ 21-24) ይጠናቀቃል። የዳዊት የመጨረሻ ቃላት እግዚአብሔር ከእርሱ ጋር የገባውን የዘላለም ቃል ኪዳን ፍጻሜ መጠባበቁን (2 ሳሙ 23፡1-7) እና ልጁ ሰሎሞን ለጌታ ቤተ መቅደስ የሚሠራበትን የአውድማውን መሠዊያ መገንባቱን ይገልጻሉ።

### ✍️ ደራሲ
ነቢዩ ሳሙኤል የመጽሐፉን የመጀመሪያ ክፍል (ምዕራፍ 1-25) ጽፎ ሊሆን ይችላል፣ ነገር ግን የመጽሐፉ ክፍሎች ከሳሙኤል ሞት በኋላ ተጽፈው ሊሆን ይችላል (1 ሳሙ 25፡1፣ 28፡13)። ቀሪው በናታን እና በጋድ ተጽፎ ሊሆን ይችላል (1 ዜና 29፡29)።

### 📅 የተጻፈበት ዘመን
የመጽሐፉ ፍንጮች መጽሐፉ የተጻፈው መንግሥቱ በተከፈለበት ወቅት እና የሰሜኑ መንግሥት ከመውደቁ በፊት እንደሆነ ያመለክታሉ።
1. እስራኤል እና ይሁዳ ተለይተዋል (11፡8፤ 17፡52፤ 18፡16)
2. ዳዊት በአንኩስ የተላከባት የፍልስጥኤማውያን ከተማ ጺቅላግ "እስከ ዛሬ ድረስ ለይሁዳ ነገሥታት" እንደሆነች ተገልጻለች (27፡6)። ይህ መንግሥቱ ከተከፈለ በኋላ ስላለው ጊዜ ብቻ ሳይሆን በይሁዳ "ነገሥታት" ስለነበሩበት ጊዜም ይናገራል።
3. ሆኖም የሰሜኑ መንግሥት መውደቁን የሚያሳይ ምንም ዓይነት ፍንጭ በጽሑፉ ውስጥ የለም።
4. ስለዚህ የሳሙኤልን መጽሐፍ አጻጻፍ መንግሥቱ ከተከፈለ በኋላ (931 ዓ.ዓ.) ነገር ግን ሰማርያ ከመውደቋ በፊት (722/21 ዓ.ዓ.) ባለው ጊዜ ውስጥ ማስቀመጥ የተሻለ ይመስላል።

### ⏳ የጊዜ ሰሌዳ
የ1ኛ እና 2ኛ ሳሙኤል የጊዜ ሰሌዳ ከዔሊ ዘመን ጀምሮ እስከ ዳዊት የግዛት ዘመን ማብቂያ ድረስ በግምት 140 ዓመታትን (ከ1100 ዓ.ዓ. እስከ 971 ዓ.ዓ. ገደማ) ይሸፍናል። የእነዚህ መጻሕፍት የጊዜ ሰሌዳ ከ1ኛ እና 2ኛ ዜና መዋዕል መጻሕፍት ጋር በሚከተለው መልኩ ይዛመዳል፡

### 🎯 ተደራሲያን እና ዓላማ
ይህ ትረካ የተጻፈው በፖለቲካዊ እና ማኅበራዊ ውጥረት ውስጥ ለነበሩ እስራኤላውያን የእግዚአብሔርን ሉዓላዊነት እና የመታዘዝን አስፈላጊነት ለማጉላት ነው። በሳሙኤል፣ በሳኦል እና በዳዊት ላይ በማተኮር የእስራኤልን ንግሥና መመሥረት ይዘግባል። መጽሐፉ መለኮታዊ ሉዓላዊነትን፣ የሰውን አመራር እና እግዚአብሔርን የመታዘዝ ወይም ያለመታዘዝ መዘዞችን ያጎላል።

### 🎭 ዘውግ እና ዘይቤ
የ1ኛ እና 2ኛ ሳሙኤል ዘውግ ታሪካዊ ትረካ ነው፣ ይህም ማለት ታሪካዊ እውነታዎችን ከጌታ አንጻር መተረክ፣ ለትምህርት ዓላማ በታሪክ መልክ የቀረበ ነው። መጻሕፍቱ የታሪክ መጻሕፍት ተብለው በተሰየሙት የቀኖና ክፍል ውስጥ ይካተታሉ። ባልድዊን እንዲህ ይላሉ፡- "የሳሙኤል መጻሕፍት ከፍተኛ የሥነ-ጽሑፍ ጥበብ ውጤቶች ናቸው . . . ሆን ተብሎ የተመረጡ . . . አንባቢውን ከጽሑፉ ጋር ንቁ ግንኙነት እንዲኖረው ለማድረግ የታሰቡ ናቸው" (Joyce G. Baldwin, 1 and 2 Samuel, TOTC, edited by D. J. Wiseman [Downers Grove, IL: InterVarsity, 1988], 16]። ተራኪው ታሪኩን ከእግዚአብሔር እይታ አንጻር ተርኮታል። ጌታ የታሪኩ ዋነኛ ደራሲ ስለሆነ፣ የተራኪው አመለካከት የጌታ ራሱ አመለካከት ነው።

ተራኪው የተካነ የታሪክ ነጋሪ ነው። የ1ኛ እና 2ኛ ሳሙኤል ተራኪ/ታሪክ ነጋሪ ያለውን አስደናቂ የሥነ-ጽሑፍ ችሎታ እና ረቂቅነት አቅልሎ ማየት አይቻልም። የእርሱ ብልሃተኛ የሆነ የቅኔ (irony)፣ የሳቅ (humor)፣ ወደ ኋላ መለስ ብሎ የማየት (flashback) እና የድራማ ውጥረትና መፍትሔ አጠቃቀም አስገራሚ ነው። ትረካው በክስተቶቹ ውስጥ በምናባችን እንድንሳተፍ ይጠይቀናል፣ በዚህም የራሳችን ታሪክ በእግዚአብሔር ጸጋ እንዴት ከታላቁ የቤዛነት ታሪክ ጋር እንደሚጣጣምና የእርሱ አካል እንደሆነ እንድንገነዘብ ይረዳናል።

የማይረሱ ገጸ-ባህሪያት፣ እውነተኛ ሰዎች በትረካው ውስጥ ተበታትነው ይገኛሉ። ተራኪው ለዳዊት ብዙ ምዕራፎችን ሰጥቷል። ከሙሴ ቀጥሎ እንደ ዳዊት የእስራኤልን ምናብ የሳበ ሌላ ሰው የለም፤ ዳዊት የእስራኤል ታላቅ ንጉሥ እና ተከታዮቹ ነገሥታት ሁሉ የሚመዘኑበት መስፈርት ነበር። እርሱ እንደ እግዚአብሔር ልብ የሆነ ሰው ነበር፣ ሆኖም የእግዚአብሔር መንፈስ በ2 ሳሙ 11 ላይ የተዘገበውን አስከፊ ኃጢአቱን አልሸሸገም። ከማንም በላይ አንባቢው በ1ኛ እና 2ኛ ሳሙኤል ውስጥ ጌታን ያገኘዋል። 1ኛ እና 2ኛ ሳሙኤል ልክ እንደ መጽሐፍ ቅዱስ ሁሉ በእውነት የእርሱ ታሪክ ናቸው።

### 🎵 መዝሙራት በዳዊት ሕይወት
ዳዊት በመዝሙር መጽሐፍ ውስጥ ካሉት መዝሙራት መካከል ግማሽ ያህሉን ጽፏል። አሥራ አራት መዝሙራት በዳዊት ሕይወት ውስጥ ከነበሩ ልዩ ክስተቶች ጋር የሚያያይዟቸው መግቢያዎች አሏቸው (መዝ 3፤ 7፤ 18፤ 30፤ 34፤ 51፤ 52፤ 54፤ 56፤ 57፤ 59፤ 60፤ 63፤ 142)። ዘጠኝ መዝሙራት ዳዊት ከሳኦል በሚሸሽበት ወቅት ተጽፈዋል ("የስደተኛው መዝሙራት")። መግቢያ ያላቸው ቀሪዎቹ መዝሙራት ዳዊት ንጉሥ ከሆነ በኋላ ከነበሩ ልዩ አጋጣሚዎች ጋር ይያያዛሉ፣ እነዚህም "የንጉሡ መዝሙራት" ይሆናሉ።
`;

const INSTRUCTIONS_CONTENT = `
### 🛠️ How to Get Started
Read “How to Get Started” before you begin... believe us, it will help! It is a vital part of getting started on the right foot!

#### 🛡️ FIRST
As you study the books of 1 and 2 Samuel and 1 Chronicles, you will need four things in addition to this book:
1. **A Bible you are willing to mark in.** Marking is essential because it is an integral part of the learning process and will help you remember and retain what you learned.
2. **Colored pencils.**
3. **A composition notebook or loose-leaf notebook** for working on your assignments and recording your insights.

#### ⚔️ SECOND
1. **Daily Study:** The study should take you between 20 and 30 minutes a day. However, if you desire to spend more time, you will increase your intimacy with the Word of God and the God of the Word. If you are doing this study within the framework of a class and you find the lessons too heavy, then simply do what you can. To do a little is better than to do nothing. Don’t be an all-or-nothing person when it comes to Bible study.

**Spiritual Warfare:** Any time you get into the Word of God, you enter into more intensive warfare with the devil (our enemy). Why? Every piece of the Christian’s armor is related to the Word of God. And the enemy doesn’t want you prepared for battle. Thus, the warfare! Remember that our one and only offensive weapon is the sword of the Spirit, which is the Word of God, and it is enough to fell the enemy.

**Choice and Discipline:** To study or not to study is a matter of choice first, discipline second. It is a matter of the heart... on what or whom are you setting your heart? **Get armed for war!** And remember, victory is certain.

2. **The 5 W's and an H:** As you read each chapter, train yourself to think through the content of the text by asking: **Who, What, When, Where, Why, and How.**
   - a. What is the chapter about?
   - b. Who are the main characters?
   - c. When does this event or teaching take place?
   - d. Where does this happen?
   - e. Why is this being done or said?
   - f. How did this happen?

4. **Key Words:** You will be told about certain key words that would be wise to mark throughout this study. This is the purpose of the colored pencils and the colored pen. If you will develop the habit of marking your Bible, you will find it will make a significant difference in the effectiveness of your study and in how much you retain.
   - A key word is an important word that is used by the author repeatedly in order to convey his message.
   - When you mark a key word, you should also mark its synonyms and its pronouns (he, his, she, her, it, we, they, us, our, you, their, them) in the same way.
   - Marking can be done by colors, symbols, or a combination. Colors are easier to distinguish.

5. **Locations:** Because locations are important in a historical book, you will find it helpful to mark locations in a distinguishable way. Try **double underlining every reference to a location in green** (grass and trees are green!). Maps are included in this study so you can look up the locations in order to put yourself into context geographically.

6. **Charts:** Charts called **1 SAMUEL AT A GLANCE** are located in the tracker section. When you complete your study of each chapter, record the main theme of that chapter on the appropriate chart under the chapter number. The main theme is the topic, event, or subject that the chapter deals with the most.

7. **Prayer:** Begin your study with prayer. Don't start without it. Why? Because the Bible is a divinely inspired book. These truths are divinely understood. Simply tell God you want to understand His Word so you can live accordingly. Nothing pleases Him more than obedience.

8. **Lessons for Life:** Each day when you finish your lesson, take some time to think about what you read. Ask your heavenly Father how you can apply these insights, principles, precepts, and commands to your own life. Record these “Lessons for Life” in your notebook.

#### 📅 THIRD
This study is designed so that you have an assignment for every day of the week. This puts you where you should be—in the Word of God on a daily basis. If you will do your study daily, you will find it more profitable than doing a week’s study in one sitting. 

**Memory Verses:** The seventh day of each week has several features that differ. You will find a verse or two for you to memorize and **STORE IN YOUR HEART**. This will help you focus on a major truth covered in your study that week.

**Context is Key:** Always examine your insights by carefully observing the text to see what it says. Then, before you decide what the passage means, make sure you interpret it in the light of its context. Context is what goes with the text... the Scriptures preceding and following what is written. Scripture will never contradict Scripture.
`;

const WEEKLY_PLAN = [
  { week: "Week One", theme: "What Will It Take for You to Give God Your Heart?" },
  { week: "Week Two", theme: "When the Glory of the LORD Departs..." },
  { week: "Week Three", theme: "Whom Do You Want to Rule over You...God or Man?" },
  { week: "Week Four", theme: "What Does God See When He Looks at Your Heart?" },
  { week: "Week Five", theme: "Can God Truly Make My Heart Like His? How?" },
  { week: "Week Six", theme: "Are You Willing to Let God Handle Your Enemies for You?" },
  { week: "Week Seven", theme: "Every Man Dies...But How?" },
];

const CHAPTER_THEMES = Array.from({ length: 31 }, (_, i) => ({
  chapter: i + 1,
  segment: i < 7 ? "Samuel, The Last Judge" : i < 15 ? "From Samuel to Saul" : "The Preparation of Another King"
}));

// --- Components ---

const SectionHeader = ({ title, subtitle, number }: { title: string, subtitle?: string, number: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="h-[1px] w-8 bg-indigo-500" />
      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.5em]">{number} — {subtitle}</span>
    </div>
    <h2 className="text-5xl md:text-6xl font-serif font-light tracking-tight text-white">{title}</h2>
  </motion.div>
);

export default function App() {
  const [isDownloading, setIsDownloading] = useState(false);

  const { scrollYProgress } = useScroll();

  const downloadTrackerPDF = async () => {
    const trackerElement = document.getElementById('tracker-content');
    if (!trackerElement) return;
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(trackerElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#141414'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4'); // Landscape for the chart
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('1-Samuel-At-A-Glance.pdf');
    } catch (error) {
      console.error('Tracker PDF Generation failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F4] font-sans selection:bg-white selection:text-black overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-indigo-500 to-emerald-500 z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Immersive Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-overlay" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.12),transparent_40%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,rgba(249,115,22,0.08),transparent_40%)]" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Section - Editorial Style */}
      <header className="relative min-h-[90vh] flex flex-col justify-center px-8 md:px-20 z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] w-12 bg-white/30" />
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white/50">Bible Challenge 2018</span>
          </div>
          
          <h1 className="text-[14vw] md:text-[10vw] font-serif font-light leading-[0.85] tracking-tighter mb-12">
            Desiring <br />
            <span className="italic font-normal text-indigo-400">After</span> <br />
            God’s Heart.
          </h1>

          <div className="grid md:grid-cols-2 gap-12 items-end">
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={() => document.getElementById('background')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-6 border border-white/20 rounded-full font-bold text-sm hover:bg-white/5 transition-all"
              >
                EXPLORE CONTENT
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 md:px-20 space-y-64 pb-64">
        
        {/* Section 1: Background */}
        <section id="background" className="pt-32">
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <SectionHeader number="01" title="Background" subtitle="Context" />
                <p className="text-white/40 text-sm font-light leading-relaxed">
                  Understanding the sunset of the judges and the dawn of the monarchy.
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="markdown-body">
                <Markdown>{BACKGROUND_CONTENT}</Markdown>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Instructions */}
        <section id="instructions">
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-4 lg:order-last">
              <div className="sticky top-32">
                <SectionHeader number="02" title="Start Here" subtitle="Preparation" />
                <p className="text-white/40 text-sm font-light leading-relaxed">
                  Equipping yourself with the tools for spiritual warfare and deep study.
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="p-12 bg-[#141414] rounded-[3rem] border border-white/5 shadow-2xl">
                <div className="markdown-body">
                  <Markdown>{INSTRUCTIONS_CONTENT}</Markdown>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Schedule */}
        <section id="schedule">
          <div className="text-center mb-32">
            <div className="flex justify-center items-center gap-4 mb-6">
              <div className="h-[1px] w-8 bg-orange-500" />
              <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.5em]">03 — Roadmap</span>
            </div>
            <h2 className="text-6xl font-serif font-light mb-4">7-Week Study Plan</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WEEKLY_PLAN.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative bg-[#141414] p-12 rounded-[3rem] border border-white/5 hover:border-orange-500/30 transition-all group overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="text-8xl font-serif italic">{idx + 1}</span>
                </div>
                <div className="text-[10px] font-black text-orange-400 uppercase tracking-[0.3em] mb-8">{item.week}</div>
                <h4 className="text-2xl font-serif font-light leading-tight mb-12 group-hover:text-white transition-colors relative z-10">
                  {item.theme}
                </h4>
                <div className="flex items-center gap-2 text-white/20 group-hover:text-white/50 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-widest">View Details</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 4: Tracker */}
        <section id="tracker">
          <div className="grid lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-8 bg-orange-500" />
                <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.5em]">04 — Visuals</span>
              </div>
              <h2 className="text-6xl font-serif font-light mb-8 leading-tight">1 Samuel <br />At a Glance</h2>
              <p className="text-white/50 text-lg font-light leading-relaxed mb-12">
                A visual segmentation of the book, tracking the transition from Samuel to Saul, and the preparation of David. Use this chart to record your daily insights.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="px-6 py-3 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">31 Chapters</div>
                  <div className="px-6 py-3 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">3 Segments</div>
                </div>

                <button 
                  onClick={downloadTrackerPDF}
                  className="flex items-center gap-4 px-8 py-4 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-2xl font-bold text-xs hover:bg-orange-500/20 transition-all group"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD CHART PDF
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-7" id="tracker-content">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-indigo-500 rounded-[4rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
                <div className="relative bg-[#141414] rounded-[3.5rem] p-8 border border-white/10 overflow-hidden shadow-2xl">
                  <div className="flex justify-between items-center mb-8">
                    <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Visual Study Guide</div>
                    <div className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1544923246-77307dd654ca?q=80&w=1974&auto=format&fit=crop" 
                    alt="1 Samuel at a Glance" 
                    className="w-full h-auto rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">1 Samuel Tracker</span>
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">v1.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Minimalist Navigation */}
      <nav className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full p-2 flex items-center gap-1 shadow-2xl">
          {[
            { id: 'background', label: '01' },
            { id: 'instructions', label: '02' },
            { id: 'schedule', label: '03' },
            { id: 'tracker', label: '04' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="w-14 h-14 rounded-full flex items-center justify-center text-[10px] font-black text-white/30 hover:text-white hover:bg-white/10 transition-all"
            >
              {item.label}
            </button>
          ))}
          <div className="w-[1px] h-8 bg-white/10 mx-2" />
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-14 h-14 rounded-full flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-all"
          >
            <ArrowRight className="w-4 h-4 -rotate-90" />
          </button>
        </div>
      </nav>

      {/* Footer */}
      <footer className="py-32 border-t border-white/5 px-8 text-center bg-[#050505]">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-serif italic mb-12">Heart of God.</h2>
          <p className="text-white/30 text-sm font-light leading-relaxed mb-12">
            "For to us God revealed them through the Spirit; for the Spirit searches all things, even the depths of God."
          </p>
          <div className="flex justify-center gap-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/20">© 2018</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Bible Challenge</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
