import React, { useState } from 'react';
import { ClipboardCheck, Copy, ExternalLink, FileSpreadsheet, CheckCircle2 } from 'lucide-react';

// ⚠️ นำลิงก์ Google Form ของคุณมาวางแทนที่ลิงก์ตัวอย่างด้านล่างนี้
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdDrIw-72uYepBNB3XekLEiuu4YEkXGqkO_SBcBTd1j4Dtj9A/viewform";

export default function ResearchExportCard({
  foodLogs = [],
  exerciseLogs = [],
  savedRestaurants = [],
  savedMeals = [],
  profile = {},
  bmi = "-",
  tdee = "-"
}) {
  const [showSummary, setShowSummary] = useState(false);
  const [copied, setCopied] = useState(false);

  // คำนวณสถิติการใช้งานของผู้ทดลอง
  const totalMeals = foodLogs.length;
  const totalCalories = foodLogs.reduce((sum, item) => sum + (Number(item.calories) || 0), 0);
  const avgCaloriesPerMeal = totalMeals > 0 ? Math.round(totalCalories / totalMeals) : 0;

  const mealsWithPrice = foodLogs.filter((item) => Number(item.price) > 0);
  const totalSpent = mealsWithPrice.reduce((sum, item) => sum + Number(item.price), 0);
  const avgPricePerMeal = mealsWithPrice.length > 0 ? Math.round(totalSpent / mealsWithPrice.length) : 0;

  const totalWorkouts = exerciseLogs.length;
  const totalWorkoutMinutes = exerciseLogs.reduce((sum, item) => sum + (Number(item.duration) || 0), 0);
  const totalBurned = exerciseLogs.reduce((sum, item) => sum + (Number(item.calories) || 0), 0);

  // สร้างข้อความสรุปสำหรับให้ผู้ทดลองก๊อปปี้ไปวางใน Google Form
  const summaryText = [
    `[สรุปผลการใช้งาน Eat Around SWU]`,
    `• ผู้ทดลอง: ${profile.name || "นิสิต มศว"} (${profile.faculty || "ไม่ระบุคณะ"})`,
    `• ค่าสุขภาพ: BMI ${bmi} | TDEE ${tdee} kcal/วัน (เป้าหมาย: ${profile.goal || "-"})`,
    `• การบันทึกอาหาร: ${totalMeals} รายการ (รวม ${totalCalories} kcal | เฉลี่ย ${avgCaloriesPerMeal} kcal/มื้อ)`,
    `• ค่าใช้จ่ายอาหารที่บันทึก: รวม ${totalSpent} บาท (เฉลี่ย ${avgPricePerMeal} บาท/มื้อ)`,
    `• การออกกำลังกาย: ${totalWorkouts} ครั้ง (${totalWorkoutMinutes} นาที | เผาผลาญ ${totalBurned} kcal)`,
    `• รายการที่บันทึกไว้: ร้านโปรด ${savedRestaurants.length} ร้าน | เซตงบประหยัด ${savedMeals.length} เซต`,
    `• วันที่ส่งข้อมูล: ${new Date().toLocaleDateString('th-TH')}`
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      alert("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณากดค้างที่กล่องข้อความเพื่อคัดลอก");
    }
  };

  return (
    <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white rounded-2xl p-5 shadow-md border border-emerald-700 my-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-700/80 text-emerald-100 px-2.5 py-1 rounded-full mb-2">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            สำหรับผู้เข้าร่วมทดสอบระบบ (เก็บข้อมูลวิจัย)
          </span>
          <h3 className="text-lg font-bold">สรุปผลการใช้งาน & ส่งแบบประเมิน</h3>
          <p className="text-sm text-emerald-100/90 mt-0.5">
            ทดลองใช้งานเสร็จแล้ว กดดูสรุปสถิติของตัวเองและส่งข้อมูลผ่าน Google Form ได้เลย
          </p>
        </div>

        <button
          onClick={() => setShowSummary(!showSummary)}
          className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-xl transition shadow-sm shrink-0"
        >
          <ClipboardCheck className="w-4 h-4" />
          {showSummary ? "ซ่อนสรุปผล" : "สรุปผลการใช้งานของฉัน"}
        </button>
      </div>

      {showSummary && (
        <div className="mt-4 pt-4 border-t border-emerald-700/80 space-y-3">
          {/* กล่องแสดงสรุปสถิติ */}
          <div className="bg-emerald-950/70 rounded-xl p-3.5 text-xs sm:text-sm text-emerald-50 font-mono whitespace-pre-line border border-emerald-700/60 select-all">
            {summaryText}
          </div>

          {/* ปุ่มคัดลอก + ลิงก์ Google Form */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 font-semibold px-4 py-2.5 rounded-xl transition"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  คัดลอกสรุปเรียบร้อยแล้ว!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  1. คัดลอกสรุปผลลัพธ์
                </>
              )}
            </button>

            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-xl transition text-center"
            >
              <ExternalLink className="w-4 h-4" />
              2. เปิด Google Form เพื่อส่งผลลัพธ์
            </a>
          </div>
          <p className="text-xs text-emerald-200/80 text-center">
            วิธีส่ง: กดปุ่ม <b>"1. คัดลอกสรุปผลลัพธ์"</b> แล้วกด <b>"2. เปิด Google Form"</b> เพื่อนำข้อความไปวางในช่องคำตอบ
          </p>
        </div>
      )}
    </div>
  );
}