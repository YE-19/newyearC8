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
  message:  `احبك يالزراب اقسم بالله احبك يالزراب اجمل زرب بحياتي اريد اقولك شكد اني فرحانة إن راح ندخل سنة جديدة سوا والله من احلى الأشياء اللي صارتلي بسنة 2026 هي معرفتي بيك ووجودك بحياتي وانت من اعظم إنجازاتي اقسم بالله نعمه اشكر ربي عليها وأتمنى من كل قلبي ربي يديمك لي ونكمل باقي سنينا سوا ونشارك بعض تفاصيل ايامنا واشوفك تحقق كل اللي تتمناه وتكون هالسنة احلى واجمل عليك وتعدي الخامس وتجيب 101 مو 100 بس وهم بالسادس وتصير دكتور ونسافر سوا للصين ونعوفهم ونعيش مع بعض ونشوف ييجان وأزوجك ابني شياو

يلا تخبلت كل عام وانت معي حبيبي ويارب ما تكون اخر سنة نستقبلها سوا احبك كومة بالعراقي يا احلى ملاكي وقسم اهيمك يا احلى امير بالدنيا هو اميري وبس وهم هم وكل سنه واحنا نكمل صداقه ييجان احبك يا زربه`,
};

export { defaultGift };
export default defaultGift;