// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  recipientName?: string; // Name of the person receiving the gift
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  recipientName: "لي لي",
  senderName: "مع كل حبي",                        // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message:  `احبچ يالزراب اقسم بالله احبچ يالزراب اجمل زربه بحياتي اريد اقولك شكد اني فرحانة إن راح ندخل سنة جديدة سوا والله من احلى الأشياء اللي صارتلي بسنة 2026 هي معرفتي بيك ووجودك بحياتي وانتِ من اعظم إنجازاتي اقسم بالله نعمه اشكر ربي عليها وأتمنى من كل قلبي ربي يديمك لي و نكمل باقي سنينا سوا و نشارك بعض تفاصيل ايامنا واشوفك تحققين كل اللي تتمنيه وتكون هالسنة احن واجمل عليك و تعدين الخامس و تجيبين101مو100بس و هم بالسادس و تصيري دكتورة و نسافر سوا للصين و نعوفهم و نعيش مع بعض و نشوف ييجان و ازوجك ابني شياو يلا تخبلت كل عام وإنتِ معي حبيبتي و يارب ما تكون اخر سنة نستقبلها سوا احبج كومة بالعراقي يا احلى ملاكي وقسم اهيمك يا احلى اميره بالدنيا هي اميرتي وبس و هم هم و كل سنه واحنا نكمل صداقه ييجان احبچ يا زربه`,
};

export { defaultGift };
export default defaultGift;