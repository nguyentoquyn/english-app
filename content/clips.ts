import type { Cue } from "@/lib/cues";
import { waveClips } from "@/content/wave-clips";

export type StudioClip = {
  id: string;
  title: string;
  titleVi: string;
  level: string;
  cues: Cue[];
};

export const studioClips: StudioClip[] = [
  {
    id: "market",
    title: "At the market",
    titleVi: "Ở chợ",
    level: "A1",
    cues: [
      { start: 0, end: 3, en: "How much are these oranges?", vi: "Những quả cam này giá bao nhiêu?" },
      { start: 3, end: 6, en: "They are twenty thousand dong a kilo.", vi: "Hai mươi nghìn một ký." },
      { start: 6, end: 9, en: "Can I have two kilos, please?", vi: "Cho tôi hai ký nhé." },
      { start: 9, end: 12, en: "Sure. Anything else?", vi: "Được. Còn gì nữa không?" },
    ],
  },
  {
    id: "desk",
    title: "A short work note",
    titleVi: "Tin nhắn việc",
    level: "A2",
    cues: [
      { start: 0, end: 4, en: "I sent the report this morning.", vi: "Sáng nay tôi đã gửi báo cáo." },
      { start: 4, end: 8, en: "Could you check the last page?", vi: "Bạn xem giúp trang cuối được không?" },
      { start: 8, end: 12, en: "The numbers for March look low.", vi: "Số của tháng ba có vẻ thấp." },
      { start: 12, end: 16, en: "I will update the file before lunch.", vi: "Tôi sẽ sửa file trước giờ ăn trưa." },
    ],
  },
  {
    id: "clinic",
    title: "At the clinic",
    titleVi: "Ở phòng khám",
    level: "B1",
    cues: [
      { start: 0, end: 4, en: "I have had a sore throat since Monday.", vi: "Tôi đau họng từ thứ Hai." },
      { start: 4, end: 8, en: "Do you have a fever or a cough?", vi: "Bạn có sốt hoặc ho không?" },
      { start: 8, end: 12, en: "No fever, but it hurts when I swallow.", vi: "Không sốt, nhưng nuốt thì đau." },
      { start: 12, end: 16, en: "Please rest and drink warm water today.", vi: "Hôm nay hãy nghỉ và uống nước ấm." },
    ],
  },
  ...waveClips,
];

export const studioById = new Map(studioClips.map((clip) => [clip.id, clip]));
