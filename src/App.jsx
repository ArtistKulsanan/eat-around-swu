import React, { useState, useEffect, useMemo } from 'react';
import ResearchExportCard from './ResearchExportCard';
import {
  Home,
  Search,
  Wallet,
  HeartPulse,
  Dumbbell,
  Users,
  User,
  MapPin,
  Star,
  Clock,
  Flame,
  Plus,
  Trash2,
  Bookmark,
  Heart,
  MessageCircle,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Utensils,
  ChefHat,
  X,
  RotateCcw,
  Share2,
  Edit3,
  Scale,
  Activity,
  Info,
  UserCheck
} from 'lucide-react';

// ============================================================================
// INITIAL THAI STUDENT SAMPLE DATASET (SWU PRASARNMIT CAMPUS, BANGKOK)
// ============================================================================

const FOOD_CATEGORIES = [
  'ทั้งหมด',
  'อาหารไทย',
  'อาหารตามสั่ง',
  'ก๋วยเตี๋ยว',
  'อาหารญี่ปุ่น',
  'อาหารเกาหลี',
  'อาหารอีสาน',
  'อาหารสุขภาพ',
  'คาเฟ่ & เครื่องดื่ม',
  'ของหวาน',
  'อาหารร้านสะดวกซื้อ',
  'อื่นๆ'
];

const CAMPUS_LOCATIONS = [
  'ทั้งหมด',
  'ตลาดนัด มศว (อังคาร/พฤหัส)',
  'ซอยประสานมิตร / สุขุมวิท 23',
  'หน้าประตู 4 มศว',
  'ตึกไข่ดาว / โรงอาหารกลาง',
  'อโศก / เพชรบุรี'
];

const INITIAL_RESTAURANTS = [
  {
    id: 'rest-1',
    name: 'ป้าแต๋วตามสั่ง ซอยประสานมิตร',
    category: 'อาหารตามสั่ง',
    priceRange: '50–80 บาท',
    avgPrice: 55,
    rating: 4.8,
    reviewCount: 142,
    distance: '180 ม. จากประตู 4',
    distanceMeters: 180,
    location: 'ซอยประสานมิตร / สุขุมวิท 23',
    address: 'ซอยสุขุมวิท 23 (ประสานมิตร) แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพฯ (ข้อมูลตัวอย่าง)',
    hours: '07:30 - 16:30 น. (จันทร์-เสาร์)',
    image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=800&q=80',
    description: 'ร้านตามสั่งขวัญใจเด็ก มศว ให้ข้าวเยอะมาก ราคานิสิต มีน้ำซุปกระดูกหมูให้ตักฟรี ทีเด็ดคือกระเพราหมูสับไข่ดาวกรอบและหมูกรอบคั่วพริกเกลือ',
    mapCoords: { x: 64, y: 42 },
    menus: [
      { id: 'm-101', name: 'ข้าวกะเพราไก่ชิ้น + ไข่ดาว', price: 55, calories: 560, protein: 28, carbs: 62, fat: 21 },
      { id: 'm-102', name: 'ข้าวหมูกระเทียมพริกไทย', price: 50, calories: 540, protein: 25, carbs: 64, fat: 19 },
      { id: 'm-103', name: 'สุกี้น้ำอกไก่ (ไม่ใส่วุ้นเส้นเยอะ)', price: 55, calories: 340, protein: 30, carbs: 32, fat: 9 },
      { id: 'm-104', name: 'ข้าวผัดไข่ใส่ผักรวม', price: 45, calories: 480, protein: 16, carbs: 68, fat: 15 }
    ],
    reviews: [
      { id: 'rev-1', user: 'มิ้นท์ มนุษย์ฯ ปี 3', rating: 5, text: 'ให้เยอะจนกินแทบไม่หมด 55 บาทได้ไข่ดาวด้วย คุ้มสุดในซอย!', date: '2 วันที่แล้ว' },
      { id: 'rev-2', user: 'เจมส์ นวัตกรรมฯ ปี 2', rating: 4.5, text: 'ช่วงเที่ยงคนเยอะหน่อย แนะนำสั่งผ่านไลน์หรือไปก่อน 11.45 น.', date: '1 สัปดาห์ที่แล้ว' }
    ]
  },
  {
    id: 'rest-2',
    name: 'ก๋วยเตี๋ยวต้มยำตำลึง ประตู 4',
    category: 'ก๋วยเตี๋ยว',
    priceRange: '50–80 บาท',
    avgPrice: 50,
    rating: 4.7,
    reviewCount: 98,
    distance: '90 ม. หน้าประตู 4',
    distanceMeters: 90,
    location: 'หน้าประตู 4 มศว',
    address: 'หน้าประตู 4 มหาวิทยาลัยศรีนครินทรวิโรฒ ประสานมิตร (ข้อมูลตัวอย่าง)',
    hours: '08:00 - 15:30 น. (ทุกวัน)',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80',
    description: 'ก๋วยเตี๋ยวต้มยำมะนาวสด รสจัดจ้านถึงใจ ใส่ใบตำลึงสดและถั่วลิสงคั่วเอง ธรรมดา 50 บาท พิเศษ 60 บาท อิ่มกำลังดี',
    mapCoords: { x: 46, y: 66 },
    menus: [
      { id: 'm-201', name: 'เส้นเล็กต้มยำหมูสับตำลึง', price: 50, calories: 410, protein: 22, carbs: 54, fat: 11 },
      { id: 'm-202', name: 'เกาเหลาหมูรวม + ข้าวเปล่า', price: 60, calories: 450, protein: 29, carbs: 52, fat: 13 },
      { id: 'm-203', name: 'บะหมี่แห้งต้มยำไม่ใส่กากหมู', price: 50, calories: 390, protein: 21, carbs: 55, fat: 8 }
    ],
    reviews: [
      { id: 'rev-3', user: 'แพรว ศึกษาศาสตร์ ปี 4', rating: 5, text: 'ต้มยำมะนาวแท้ หอมมาก กินตั้งแต่ปี 1 จนตอนนี้ปี 4 แล้วค่ะ', date: '3 วันที่แล้ว' }
    ]
  },
  {
    id: 'rest-3',
    name: 'SWU Green Bowl อาหารคลีน & สลัดโรล',
    category: 'อาหารสุขภาพ',
    priceRange: '50–80 บาท',
    avgPrice: 69,
    rating: 4.9,
    reviewCount: 115,
    distance: '120 ม. ตลาดนัด มศว',
    distanceMeters: 120,
    location: 'ตลาดนัด มศว (อังคาร/พฤหัส)',
    address: 'ลานตลาดนัด มศว ประสานมิตร (วันอังคาร & พฤหัสบดี) (ข้อมูลตัวอย่าง)',
    hours: '07:00 - 14:30 น. (อังคาร และ พฤหัสบดี)',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    description: 'อาหารคลีนราคานักศึกษา อกไก่นุ่มซูวี ข้าวไรซ์เบอร์รี่ออร์แกนิก และสลัดโรลน้ำจิ้มซีฟู้ดงาขาว คำนวณแคลอรีและโปรตีนให้ทุกกล่อง',
    mapCoords: { x: 35, y: 45 },
    menus: [
      { id: 'm-301', name: 'ข้าวไรซ์เบอร์รี่อกไก่นุ่มพริกไทยดำ', price: 69, calories: 420, protein: 38, carbs: 46, fat: 7 },
      { id: 'm-302', name: 'สลัดโรลปูอัดไข่กุ้ง (8 ชิ้น)', price: 50, calories: 260, protein: 14, carbs: 34, fat: 6 },
      { id: 'm-303', name: 'อกไก่ปั่นโปรตีนสูง รสโกโก้กล้วยหอม', price: 55, calories: 290, protein: 35, carbs: 28, fat: 3 }
    ],
    reviews: [
      { id: 'rev-4', user: 'ต้น พลศึกษา ปี 3', rating: 5, text: 'สายเวทห้ามพลาด อกไก่นุ่มมากไม่ฝืดคอ โปรตีนแน่นในราคา 69 บาท', date: 'เมื่อวาน' }
    ]
  },
  {
    id: 'rest-4',
    name: 'โรงอาหารตึกไข่ดาว (โซนข้าวราดแกง)',
    category: 'อาหารไทย',
    priceRange: 'ต่ำกว่า 50 บาท',
    avgPrice: 40,
    rating: 4.5,
    reviewCount: 210,
    distance: 'ในรั้ว มศว (อาคารนวัตกรรมฯ)',
    distanceMeters: 40,
    location: 'ตึกไข่ดาว / โรงอาหารกลาง',
    address: 'ชั้น 1 อาคารนวัตกรรม ศาสตราจารย์ ดร.สาโรช บัวศรี มศว ประสานมิตร (ข้อมูลตัวอย่าง)',
    hours: '06:30 - 15:00 น. (จันทร์-ศุกร์)',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
    description: 'จุดพึ่งพิงยามสิ้นเดือนของนิสิต มศว ข้าวราดแกง 1 อย่าง 35 บาท 2 อย่าง 40-45 บาท แอร์เย็นฉ่ำ มีเมนูหลากหลายทุกวัน',
    mapCoords: { x: 52, y: 34 },
    menus: [
      { id: 'm-401', name: 'ข้าวราดแกง 2 อย่าง (ผัดผัก + ไข่พะโล้)', price: 40, calories: 490, protein: 20, carbs: 65, fat: 15 },
      { id: 'm-402', name: 'ข้าวราดแกง 1 อย่าง (คั่วกลิ้งอกไก่)', price: 35, calories: 410, protein: 24, carbs: 58, fat: 9 },
      { id: 'm-403', name: 'ต้มจืดเต้าหู้หมูสับ + ข้าวสวย', price: 40, calories: 360, protein: 21, carbs: 50, fat: 8 }
    ],
    reviews: [
      { id: 'rev-5', user: 'บีม สังคมศาสตร์ ปี 1', rating: 4.5, text: 'ประหยัดสุดๆ แถมตากแอร์อ่านหนังสือต่อได้เลย', date: '4 วันที่แล้ว' }
    ]
  },
  {
    id: 'rest-5',
    name: 'แซ่บอีสานหน้ามอ ส้มตำไก่ย่าง',
    category: 'อาหารอีสาน',
    priceRange: '50–80 บาท',
    avgPrice: 65,
    rating: 4.6,
    reviewCount: 84,
    distance: '220 ม. ซอยสุขุมวิท 23',
    distanceMeters: 220,
    location: 'ซอยประสานมิตร / สุขุมวิท 23',
    address: 'ซอยสุขุมวิท 23 แยก 2 ใกล้ มศว ประสานมิตร (ข้อมูลตัวอย่าง)',
    hours: '10:30 - 20:00 น. (ทุกวัน)',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=80',
    description: 'ส้มตำปูปลาร้านัวๆ ลาบหมู อกไก่ย่างสมุนไพร เหมาะกับชวนเพื่อนมาแชร์กันหลังเลิกเรียน ราคาหารกันแล้วตกคนละไม่ถึง 70 บาท',
    mapCoords: { x: 74, y: 55 },
    menus: [
      { id: 'm-501', name: 'ส้มตำไทย + ข้าวเหนียว', price: 50, calories: 330, protein: 6, carbs: 66, fat: 4 },
      { id: 'm-502', name: 'อกไก่ย่างสมุนไพร + ข้าวเหนียว', price: 65, calories: 440, protein: 36, carbs: 54, fat: 8 },
      { id: 'm-503', name: 'ลาบหมูไม่ติดมัน + ผักสด', price: 60, calories: 250, protein: 24, carbs: 10, fat: 12 }
    ],
    reviews: [
      { id: 'rev-6', user: 'น้ำหวาน ศิลปกรรม ปี 2', rating: 4.5, text: 'อกไก่ย่างหนังกรอบเนื้อฉ่ำ กินกับส้มตำไทยคือฟินมาก', date: '5 วันที่แล้ว' }
    ]
  },
  {
    id: 'rest-6',
    name: 'Katsu & Don อโศก-ประสานมิตร',
    category: 'อาหารญี่ปุ่น',
    priceRange: '81–120 บาท',
    avgPrice: 95,
    rating: 4.7,
    reviewCount: 76,
    distance: '350 ม. ฝั่งอโศก',
    distanceMeters: 350,
    location: 'อโศก / เพชรบุรี',
    address: 'ถนนอโศกมนตรี ใกล้ทางเชื่อม มศว (ข้อมูลตัวอย่าง)',
    hours: '11:00 - 20:30 น. (ทุกวัน)',
    image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=800&q=80',
    description: 'ข้าวหน้าญี่ปุ่นสไตล์โฮมเมด ราคานักศึกษา ข้าวหน้าไก่เทอริยากิ ข้าวหน้าหมูทงคัตสึ เสิร์ฟพร้อมซุปมิโสะฟรี',
    mapCoords: { x: 24, y: 28 },
    menus: [
      { id: 'm-601', name: 'ข้าวหน้าไก่ย่างเทอริยากิ + ซุปมิโสะ', price: 89, calories: 580, protein: 32, carbs: 72, fat: 16 },
      { id: 'm-602', name: 'ข้าวหน้าหมูทงคัตสึราดไข่', price: 99, calories: 690, protein: 30, carbs: 78, fat: 26 },
      { id: 'm-603', name: 'ข้าวหน้าแซลมอนเบิร์นไฟ (มินิ)', price: 119, calories: 470, protein: 28, carbs: 58, fat: 13 }
    ],
    reviews: [
      { id: 'rev-7', user: 'ภูมิ วิศวะฯ ปี 3', rating: 5, text: 'วันไหนอยากให้รางวัลตัวเองหลังสอบเสร็จ ต้องมาร้านนี้เลย', date: '1 สัปดาห์ที่แล้ว' }
    ]
  },
  {
    id: 'rest-7',
    name: 'Prasarnmit Brew & Matcha Cafe',
    category: 'คาเฟ่ & เครื่องดื่ม',
    priceRange: '50–80 บาท',
    avgPrice: 60,
    rating: 4.8,
    reviewCount: 130,
    distance: '150 ม. ซอยประสานมิตร',
    distanceMeters: 150,
    location: 'ซอยประสานมิตร / สุขุมวิท 23',
    address: 'ซอยประสานมิตร ตรงข้ามหอพักนิสิต (ข้อมูลตัวอย่าง)',
    hours: '07:30 - 18:00 น. (ทุกวัน)',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    description: 'คาเฟ่มินิมอลโทนเขียวอบอุ่น มีปลั๊กไฟและ Wi-Fi ฟรีสำหรับนั่งทำงานกลุ่ม อเมริกาโน่เริ่มต้น 50 บาท มัทฉะลาเต้เลือกความหวานได้ 0-100%',
    mapCoords: { x: 60, y: 58 },
    menus: [
      { id: 'm-701', name: 'อเมริกาโน่เย็น (ไม่หวาน)', price: 50, calories: 15, protein: 0, carbs: 3, fat: 0 },
      { id: 'm-702', name: 'มัทฉะลาเต้ (หวาน 25%)', price: 65, calories: 120, protein: 6, carbs: 14, fat: 4 },
      { id: 'm-703', name: 'ครัวซองต์โฮลวีทแฮมชีส', price: 65, calories: 310, protein: 14, carbs: 30, fat: 15 }
    ],
    reviews: [
      { id: 'rev-8', user: 'อิงค์ บริหารฯ ปี 2', rating: 5, text: 'มัทฉะหอมมาก สั่งหวาน 25% กำลังดี นั่งปั่นงานได้ยาวๆ', date: '3 วันที่แล้ว' }
    ]
  },
  {
    id: 'rest-8',
    name: 'Seoul Oppa ต๊อกบกกี & คิมบับ',
    category: 'อาหารเกาหลี',
    priceRange: '50–80 บาท',
    avgPrice: 75,
    rating: 4.6,
    reviewCount: 64,
    distance: '130 ม. ตลาดนัด มศว',
    distanceMeters: 130,
    location: 'ตลาดนัด มศว (อังคาร/พฤหัส)',
    address: 'โซนอาหารนานาชาติ ตลาดนัด มศว (ข้อมูลตัวอย่าง)',
    hours: '08:30 - 15:00 น. (อังคาร และ พฤหัสบดี)',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
    description: 'คิมบับม้วนสดคำโต ไก่ทอดซอสเกาหลี และต๊อกบกกีชีสยืด ราคานักศึกษา เริ่มต้นกล่องละ 55 บาท',
    mapCoords: { x: 38, y: 52 },
    menus: [
      { id: 'm-801', name: 'คิมบับทูน่ามาโย (8 ชิ้น)', price: 65, calories: 430, protein: 19, carbs: 60, fat: 12 },
      { id: 'm-802', name: 'ไก่ทอดซอสเกาหลี + ข้าวญี่ปุ่น', price: 79, calories: 590, protein: 26, carbs: 68, fat: 22 }
    ],
    reviews: [
      { id: 'rev-9', user: 'มายด์ เอกเกาหลี ปี 3', rating: 4.5, text: 'คิมบับไส้แน่นมาก ซื้อไปกินก่อนเข้าคลาสบ่ายคือสะดวกสุด', date: '6 วันที่แล้ว' }
    ]
  }
];

const BUDGET_ITEMS = [
  {
    id: 'b-1',
    name: 'ข้าวราดแกง 2 อย่าง (ตึกไข่ดาว)',
    source: 'ร้านอาหารรอบ มศว',
    sourceKey: 'restaurant',
    price: 40,
    calories: 490,
    protein: 20,
    carbs: 65,
    fat: 15,
    fillingScore: 5,
    isHealthy: false,
    tag: 'ประหยัดสุด อิ่มนาน',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-2',
    name: 'ข้าวกะเพราไก่ชิ้น + ไข่ดาว (ซอยประสานมิตร)',
    source: 'ร้านอาหารรอบ มศว',
    sourceKey: 'restaurant',
    price: 55,
    calories: 560,
    protein: 28,
    carbs: 62,
    fat: 21,
    fillingScore: 5,
    isHealthy: false,
    tag: 'ยอดฮิตเด็ก มศว',
    image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-3',
    name: 'สุกี้น้ำอกไก่ (ร้านตามสั่งประตู 4)',
    source: 'ร้านอาหารรอบ มศว',
    sourceKey: 'restaurant',
    price: 55,
    calories: 340,
    protein: 30,
    carbs: 32,
    fat: 9,
    fillingScore: 4,
    isHealthy: true,
    tag: 'แคลอรีต่ำ โปรตีนดี',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-4',
    name: 'ข้าวไรซ์เบอร์รี่อกไก่นุ่ม (ตลาดนัด มศว)',
    source: 'ร้านอาหารรอบ มศว',
    sourceKey: 'restaurant',
    price: 69,
    calories: 420,
    protein: 38,
    carbs: 46,
    fat: 7,
    fillingScore: 4,
    isHealthy: true,
    tag: 'โปรตีนสูง 38g',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-5',
    name: 'ก๋วยเตี๋ยวต้มยำหมูสับตำลึง (ประตู 4)',
    source: 'ร้านอาหารรอบ มศว',
    sourceKey: 'restaurant',
    price: 50,
    calories: 410,
    protein: 22,
    carbs: 54,
    fat: 11,
    fillingScore: 4,
    isHealthy: true,
    tag: 'อิ่มพอดี 50 บาท',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-6',
    name: 'อกไก่นุ่มพริกไทยดำ + ข้าวไรซ์เบอร์รี่ (7-Eleven)',
    source: 'ร้านสะดวกซื้อ 7-Eleven',
    sourceKey: 'convenience',
    price: 59,
    calories: 380,
    protein: 33,
    carbs: 45,
    fat: 6,
    fillingScore: 4,
    isHealthy: true,
    tag: 'เซตลีนยอดฮิต',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-7',
    name: 'แซนด์วิชโฮลวีททูน่า + ไข่ต้ม 2 ฟอง (7-Eleven)',
    source: 'ร้านสะดวกซื้อ 7-Eleven',
    sourceKey: 'convenience',
    price: 49,
    calories: 390,
    protein: 26,
    carbs: 36,
    fat: 14,
    fillingScore: 4,
    isHealthy: true,
    tag: 'มื้อเช้าเร่งด่วน',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-8',
    name: 'นมถั่วเหลืองโปรตีนสูง + กล้วยหอม 1 ลูก (7-Eleven)',
    source: 'ร้านสะดวกซื้อ 7-Eleven',
    sourceKey: 'convenience',
    price: 38,
    calories: 270,
    protein: 28,
    carbs: 32,
    fat: 4,
    fillingScore: 3,
    isHealthy: true,
    tag: 'รองท้องก่อนออกกำลังกาย',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-9',
    name: 'ข้าวกล่องกะเพราหมู + น้ำเปล่า 600ml (7-Eleven)',
    source: 'ร้านสะดวกซื้อ 7-Eleven',
    sourceKey: 'convenience',
    price: 47,
    calories: 510,
    protein: 19,
    carbs: 68,
    fat: 17,
    fillingScore: 4,
    isHealthy: false,
    tag: 'สะดวก 24 ชม.',
    image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-10',
    name: 'ข้าวอกไก่ผัดผักรวมทำเอง (เฉลี่ยต่อมื้อ)',
    source: 'ทำกินเองประหยัดงบ',
    sourceKey: 'homemade',
    price: 35,
    calories: 410,
    protein: 35,
    carbs: 48,
    fat: 8,
    fillingScore: 5,
    isHealthy: true,
    tag: 'คุ้มที่สุด 35 บาท!',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-11',
    name: 'ข้าวไข่ข้นอกไก่สับ + บรอกโคลีต้ม',
    source: 'ทำกินเองประหยัดงบ',
    sourceKey: 'homemade',
    price: 32,
    calories: 430,
    protein: 31,
    carbs: 45,
    fat: 13,
    fillingScore: 4,
    isHealthy: true,
    tag: 'ทำง่ายใน 10 นาที',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'b-12',
    name: 'โอเวอร์ไนท์โอ๊ต + นมจืด + เมล็ดเจีย',
    source: 'ทำกินเองประหยัดงบ',
    sourceKey: 'homemade',
    price: 28,
    calories: 320,
    protein: 15,
    carbs: 46,
    fat: 8,
    fillingScore: 4,
    isHealthy: true,
    tag: 'มื้อเช้าเด็กหอ 28 บาท',
    image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=400&q=80'
  }
];

const FOOD_DATABASE = [
  { name: 'ข้าวกะเพราไก่ชิ้น + ไข่ดาว', calories: 560, protein: 28, carbs: 62, fat: 21, category: 'มื้อกลางวัน' },
  { name: 'ข้าวราดแกง 2 อย่าง (ตึกไข่ดาว)', calories: 490, protein: 20, carbs: 65, fat: 15, category: 'มื้อกลางวัน' },
  { name: 'อกไก่นุ่มเซเว่น (1 ชิ้น)', calories: 150, protein: 27, carbs: 3, fat: 3, category: 'ของว่าง' },
  { name: 'ไข่ต้มเซเว่น (2 ฟอง)', calories: 155, protein: 13, carbs: 1, fat: 11, category: 'มื้อเช้า' },
  { name: 'สุกี้น้ำอกไก่', calories: 340, protein: 30, carbs: 32, fat: 9, category: 'มื้อเย็น' },
  { name: 'ก๋วยเตี๋ยวต้มยำหมูสับตำลึง', calories: 410, protein: 22, carbs: 54, fat: 11, category: 'มื้อกลางวัน' },
  { name: 'ข้าวไรซ์เบอร์รี่อกไก่นุ่ม', calories: 420, protein: 38, carbs: 46, fat: 7, category: 'มื้อเย็น' },
  { name: 'อเมริกาโน่เย็น (ไม่หวาน)', calories: 15, protein: 0, carbs: 3, fat: 0, category: 'มื้อเช้า' },
  { name: 'ชาไทยเย็น (หวานน้อย 50%)', calories: 180, protein: 4, carbs: 26, fat: 6, category: 'ของว่าง' },
  { name: 'ส้มตำไทย + ข้าวเหนียว', calories: 330, protein: 6, carbs: 66, fat: 4, category: 'มื้อเย็น' }
];

const INITIAL_COMMUNITY_POSTS = [
  {
    id: 'post-1',
    author: 'น้ำอิง คณะมนุษยศาสตร์ ปี 3',
    avatarColor: 'bg-emerald-700',
    category: 'งบไม่เกิน 50 บาท',
    title: 'แจกพิกัด! มื้อเช้า 49 บาทในเซเว่นหน้าประตู 4 อิ่มยันเที่ยง',
    restaurantName: '7-Eleven หน้าประตู 4 มศว',
    price: 49,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    content: 'วันไหนมีเรียนเช้า 8 โมง แนะนำจับคู่แซนด์วิชโฮลวีททูน่า (29 บาท) + ไข่ต้มแพ็กคู่ (20 บาท) รวม 49 บาท ได้โปรตีนตั้ง 26 กรัม ไม่หิวก่อนเที่ยงแน่นอนค่ะ!',
    likes: 48,
    liked: false,
    saved: false,
    timestamp: '2 ชั่วโมงที่แล้ว',
    comments: [
      { id: 'c-1', user: 'พลอย ศึกษาศาสตร์ ปี 2', text: 'สูตรนี้กินประจำเลยค่ะ คุ้มจริง!', time: '1 ชม. ที่แล้ว' },
      { id: 'c-2', user: 'ก้อง วิศวะฯ ปี 3', text: 'ถ้าเพิ่มนมถั่วเหลืองอีกขวดคือโปรตีน 40g+ เลยครับ', time: '35 นาทีที่แล้ว' }
    ]
  },
  {
    id: 'post-2',
    author: 'ต้น พลศึกษา ปี 3',
    avatarColor: 'bg-orange-600',
    category: 'เมนูโปรตีนสูง',
    title: 'สายเวท มศว ต้องลอง! ข้าวไรซ์เบอร์รี่อกไก่นุ่ม ตลาดนัด มศว',
    restaurantName: 'SWU Green Bowl อาหารคลีน & สลัดโรล',
    price: 69,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    content: 'ทุกวันอังคารกับพฤหัสจะแวะซื้อร้านนี้ตลอด กล่องละ 69 บาท อกไก่นุ่มมากไม่แห้งเลย ให้ข้าวไรซ์เบอร์รี่กำลังดี 420 kcal โปรตีน 38g เหมาะกับคนคุมหุ่นสุดๆ',
    likes: 64,
    liked: true,
    saved: true,
    timestamp: '5 ชั่วโมงที่แล้ว',
    comments: [
      { id: 'c-3', user: 'ฟ้า นวัตกรรมฯ ปี 1', text: 'ร้านอยู่โซนไหนของตลาดนัดคะ จะไปตามรอยพรุ่งนี้', time: '3 ชม. ที่แล้ว' }
    ]
  },
  {
    id: 'post-3',
    author: 'เจมส์ วิทยาลัยนวัตกรรมฯ ปี 2',
    avatarColor: 'bg-teal-700',
    category: 'ร้านเด็ดรอบ มศว',
    title: 'รีวิว ป้าแต๋วตามสั่ง ซอยประสานมิตร ข้าวพูนจานในงบ 55 บาท',
    restaurantName: 'ป้าแต๋วตามสั่ง ซอยประสานมิตร',
    price: 55,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=800&q=80',
    content: 'ใครสายกินจุต้องร้านป้าแต๋วเลยครับ กะเพราไก่ชิ้นไข่ดาว 55 บาท ให้ข้าวเยอะมาก น้ำซุปกระดูกหมูตักเติมได้ไม่อั้น แนะนำไปก่อนเที่ยงไม่งั้นรอนานหน่อยครับ',
    likes: 82,
    liked: false,
    saved: false,
    timestamp: '1 วันที่แล้ว',
    comments: []
  }
];

const INITIAL_USER_PROFILE = {
  name: '',
  faculty: 'วิทยาลัยนวัตกรรมสื่อสารสังคม',
  bio: 'นิสิต มศว สายประหยัด เน้นกินคุ้ม สุขภาพดี',
  dailyBudget: 180,
  gender: 'male',
  age: 20,
  height: 170,
  weight: 65,
  activityLevel: 'moderate',
  goal: 'maintain',
  preferences: ['ประหยัดงบ', 'โปรตีนสูง', 'ไม่หวาน']
};

const INITIAL_FOOD_LOG = [
  {
    id: 'log-1',
    name: 'ไข่ต้มเซเว่น (2 ฟอง) + ขนมปังโฮลวีท',
    calories: 295,
    protein: 18,
    carbs: 30,
    fat: 11,
    meal: 'มื้อเช้า',
    price: 42,
    time: '08:15'
  },
  {
    id: 'log-2',
    name: 'ข้าวกะเพราไก่ชิ้น + ไข่ดาว (ป้าแต๋วตามสั่ง)',
    calories: 560,
    protein: 28,
    carbs: 62,
    fat: 21,
    meal: 'มื้อกลางวัน',
    price: 55,
    time: '12:20'
  }
];

const INITIAL_WORKOUTS = [
  {
    id: 'wo-1',
    type: 'วิ่ง (Running)',
    duration: 35,
    calories: 320,
    date: 'วันนี้',
    note: 'วิ่งจ็อกกิ้งสนามกีฬา มศว ประสานมิตร'
  },
  {
    id: 'wo-2',
    type: 'เวทเทรนนิ่ง (Weight Training)',
    duration: 45,
    calories: 240,
    date: 'เมื่อวาน',
    note: 'เล่นอกและหลัง ฟิตเนส มศว'
  }
];

const WEEKLY_CALORIE_HISTORY = [
  { day: 'จ.', intake: 1950, burned: 250 },
  { day: 'อ.', intake: 2100, burned: 400 },
  { day: 'พ.', intake: 1820, burned: 180 },
  { day: 'พฤ.', intake: 2050, burned: 350 },
  { day: 'ศ.', intake: 2250, burned: 300 },
  { day: 'ส.', intake: 1890, burned: 420 }
];

// ============================================================================
// ONBOARDING SCREEN (หน้ากรอกข้อมูลเริ่มต้นก่อนเข้าใช้งานหน้าเว็บหลัก)
// ============================================================================

function OnboardingScreen({ profile, onCompleteOnboarding }) {
  const [formData, setFormData] = useState({
    name: profile.name || '',
    faculty: profile.faculty || 'วิทยาลัยนวัตกรรมสื่อสารสังคม',
    gender: profile.gender || 'male',
    age: profile.age || 20,
    weight: profile.weight || 65,
    height: profile.height || 170,
    dailyBudget: profile.dailyBudget || 180,
    activityLevel: profile.activityLevel || 'moderate',
    goal: profile.goal || 'maintain'
  });

  // คำนวณ BMI และ TDEE แบบสดๆ ให้เห็นในหน้าฟอร์มทันที
  const livePreview = useMemo(() => {
    const w = Math.max(20, Number(formData.weight) || 60);
    const h = Math.max(100, Number(formData.height) || 170);
    const age = Math.max(10, Number(formData.age) || 20);
    const hMeter = h / 100;
    const bmi = (w / (hMeter * hMeter)).toFixed(1);

    let bmiLabel = 'สมส่วน';
    if (bmi < 18.5) bmiLabel = 'ผอม / น้ำหนักน้อย';
    else if (bmi >= 23 && bmi < 25) bmiLabel = 'ท้วม / เริ่มเกินเกณฑ์';
    else if (bmi >= 25) bmiLabel = 'น้ำหนักเกิน';

    const baseBmr = 10 * w + 6.25 * h - 5 * age + (formData.gender === 'male' ? 5 : -161);
    const mult = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 }[formData.activityLevel] || 1.375;
    let tdee = Math.round(baseBmr * mult);
    if (formData.goal === 'lose') tdee = Math.max(1200, tdee - 400);
    if (formData.goal === 'gain') tdee = tdee + 300;

    return { bmi, bmiLabel, tdee };
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedName = formData.name.trim() || 'นิสิต มศว';
    onCompleteOnboarding({
      ...profile,
      ...formData,
      name: cleanedName,
      age: Number(formData.age) || 20,
      weight: Number(formData.weight) || 65,
      height: Number(formData.height) || 170,
      dailyBudget: Number(formData.dailyBudget) || 180
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF8F5] via-[#F2F7F4] to-[#E8F3EC] flex items-center justify-center p-4 py-8">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-emerald-900/10 overflow-hidden">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-medium text-[#D8F3DC] mb-3">
            <UserCheck className="w-3.5 h-3.5 text-[#F77F00]" />
            <span>ตั้งค่าข้อมูลก่อนเริ่มใช้งาน Eat Around SWU</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">ยินดีต้อนรับสู่ Eat Around SWU</h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1.5">
            กรอกข้อมูลเบื้องต้นเพียงครั้งเดียว ระบบจะคำนวณค่า BMI, พลังงานที่ควรได้รับต่อวัน และงบอาหารให้เหมาะกับคุณทันที
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">ชื่อ / ชื่อเล่น *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="เช่น นนท์ / ณัฐพล"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">คณะ / สาขา</label>
              <input
                type="text"
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                placeholder="เช่น คณะบริหารธุรกิจเพื่อสังคม"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">เพศ</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              >
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">อายุ (ปี)</label>
              <input
                type="number"
                min="12"
                max="80"
                required
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">น้ำหนัก (กก.) *</label>
              <input
                type="number"
                min="25"
                max="250"
                step="0.5"
                required
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">ส่วนสูง (ซม.) *</label>
              <input
                type="number"
                min="100"
                max="230"
                required
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">งบประมาณค่าอาหารต่อวัน (บาท)</label>
              <input
                type="number"
                min="30"
                max="2000"
                step="10"
                required
                value={formData.dailyBudget}
                onChange={(e) => setFormData({ ...formData, dailyBudget: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-orange-50/70 border border-orange-200 font-bold text-[#F77F00] focus:outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1.5">ระดับกิจกรรมในแต่ละวัน</label>
              <select
                value={formData.activityLevel}
                onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 focus:outline-none focus:border-[#1B4332]"
              >
                <option value="sedentary">นั่งเรียนเป็นหลัก (กิจกรรมน้อย)</option>
                <option value="light">ออกกำลังกายเบาๆ 1-3 วัน/สัปดาห์</option>
                <option value="moderate">ออกกำลังกายปานกลาง 3-5 วัน/สัปดาห์</option>
                <option value="active">ออกกำลังกายหนัก 6-7 วัน/สัปดาห์</option>
              </select>
            </div>
          </div>

          {/* Goal Pills */}
          <div className="space-y-1.5 text-xs sm:text-sm">
            <label className="font-semibold text-slate-700 block">เป้าหมายหลักของคุณ</label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { key: 'lose', label: 'ลดน้ำหนัก / ลีนหุ่น' },
                { key: 'maintain', label: 'รักษาน้ำหนัก / คุมงบ' },
                { key: 'gain', label: 'เพิ่มกล้ามเนื้อ / น้ำหนัก' }
              ].map((g) => (
                <button
                  type="button"
                  key={g.key}
                  onClick={() => setFormData({ ...formData, goal: g.key })}
                  className={`py-2.5 px-3 rounded-xl font-semibold text-xs sm:text-sm border transition ${
                    formData.goal === g.key
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAF8F5] text-slate-600 border-slate-200 hover:border-[#1B4332]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Calculated Preview */}
          <div className="p-4 rounded-2xl bg-[#F4F1EA] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div>
              <span className="text-slate-500">BMI เบื้องต้น: </span>
              <strong className="text-[#1B4332]">{livePreview.bmi}</strong>{' '}
              <span className="text-xs text-slate-500">({livePreview.bmiLabel})</span>
            </div>
            <div>
              <span className="text-slate-500">เป้าหมายพลังงาน: </span>
              <strong className="text-[#F77F00]">{livePreview.tdee} kcal/วัน</strong>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#F77F00] hover:bg-[#e07200] text-white font-bold text-sm sm:text-base shadow-lg transition flex items-center justify-center gap-2"
          >
            <span>บันทึกข้อมูลและเข้าสู่หน้าเว็บหลัก</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [toast, setToast] = useState(null);

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_profile');
      return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
    } catch {
      return INITIAL_USER_PROFILE;
    }
  });

  // ตรวจสอบว่าเคยกรอกข้อมูลเริ่มต้นหรือยัง (ถ้ายังไม่เคยจะเปิดหน้า Onboarding ก่อน)
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    try {
      return localStorage.getItem('swu_onboarded') === 'true';
    } catch {
      return false;
    }
  });

  const [restaurants, setRestaurants] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_restaurants');
      return saved ? JSON.parse(saved) : INITIAL_RESTAURANTS;
    } catch {
      return INITIAL_RESTAURANTS;
    }
  });

  const [savedRestaurantIds, setSavedRestaurantIds] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_saved_rests');
      return saved ? JSON.parse(saved) : ['rest-1', 'rest-3'];
    } catch {
      return ['rest-1', 'rest-3'];
    }
  });

  const [savedBudgetMeals, setSavedBudgetMeals] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_saved_meals');
      return saved ? JSON.parse(saved) : [BUDGET_ITEMS[3], BUDGET_ITEMS[6]];
    } catch {
      return [BUDGET_ITEMS[3], BUDGET_ITEMS[6]];
    }
  });

  const [foodLog, setFoodLog] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_food_log');
      return saved ? JSON.parse(saved) : INITIAL_FOOD_LOG;
    } catch {
      return INITIAL_FOOD_LOG;
    }
  });

  const [workouts, setWorkouts] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_workouts');
      return saved ? JSON.parse(saved) : INITIAL_WORKOUTS;
    } catch {
      return INITIAL_WORKOUTS;
    }
  });

  const [communityPosts, setCommunityPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('swu_posts');
      return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_POSTS;
    } catch {
      return INITIAL_COMMUNITY_POSTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('swu_restaurants', JSON.stringify(restaurants));
      localStorage.setItem('swu_saved_rests', JSON.stringify(savedRestaurantIds));
      localStorage.setItem('swu_saved_meals', JSON.stringify(savedBudgetMeals));
      localStorage.setItem('swu_profile', JSON.stringify(profile));
      localStorage.setItem('swu_food_log', JSON.stringify(foodLog));
      localStorage.setItem('swu_workouts', JSON.stringify(workouts));
      localStorage.setItem('swu_posts', JSON.stringify(communityPosts));
      localStorage.setItem('swu_onboarded', String(hasCompletedOnboarding));
    } catch (e) {
      console.error('Storage error', e);
    }
  }, [
    restaurants,
    savedRestaurantIds,
    savedBudgetMeals,
    profile,
    foodLog,
    workouts,
    communityPosts,
    hasCompletedOnboarding
  ]);

  const [exploreSearch, setExploreSearch] = useState('');
  const [exploreCategory, setExploreCategory] = useState('ทั้งหมด');
  const [explorePriceFilter, setExplorePriceFilter] = useState('ทั้งหมด');
  const [exploreLocation, setExploreLocation] = useState('ทั้งหมด');
  const [exploreSort, setExploreSort] = useState('recommended');
  const [exploreViewMode, setExploreViewMode] = useState('grid');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const [budgetAmount, setBudgetAmount] = useState(80);
  const [budgetMode, setBudgetMode] = useState('meal');
  const [budgetSourceFilter, setBudgetSourceFilter] = useState('all');
  const [budgetSortBy, setBudgetSortBy] = useState('lowest');
  const [customTray, setCustomTray] = useState([BUDGET_ITEMS[4]]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const handleCompleteOnboarding = (newProfileData) => {
    setProfile(newProfileData);
    setHasCompletedOnboarding(true);
    setActiveTab('home');
    showToast(`ยินดีต้อนรับ ${newProfileData.name} สู่ Eat Around SWU!`);
  };

  const healthMetrics = useMemo(() => {
    const heightM = profile.height / 100;
    const bmi = heightM > 0 ? profile.weight / (heightM * heightM) : 0;

    let bmiCategory = 'สมส่วน (ปกติ)';
    let bmiColor = 'text-emerald-700 bg-emerald-100';
    if (bmi < 18.5) {
      bmiCategory = 'น้ำหนักน้อย / ผอม';
      bmiColor = 'text-sky-700 bg-sky-100';
    } else if (bmi >= 18.5 && bmi < 23) {
      bmiCategory = 'สมส่วน (สุขภาพดี)';
      bmiColor = 'text-emerald-700 bg-emerald-100';
    } else if (bmi >= 23 && bmi < 25) {
      bmiCategory = 'ท้วม / น้ำหนักเกินเล็กน้อย';
      bmiColor = 'text-amber-700 bg-amber-100';
    } else {
      bmiCategory = 'ภาวะอ้วน (ควรควบคุมอาหาร)';
      bmiColor = 'text-rose-700 bg-rose-100';
    }

    const baseBmr =
      10 * profile.weight + 6.25 * profile.height - 5 * profile.age + (profile.gender === 'male' ? 5 : -161);

    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725
    };
    const tdee = Math.round(baseBmr * (activityMultipliers[profile.activityLevel] || 1.375));

    let targetCalories = tdee;
    if (profile.goal === 'lose') targetCalories = Math.max(1200, tdee - 400);
    if (profile.goal === 'gain') targetCalories = tdee + 300;

    const targetProtein = Math.round((targetCalories * 0.25) / 4);
    const targetCarbs = Math.round((targetCalories * 0.5) / 4);
    const targetFat = Math.round((targetCalories * 0.25) / 9);

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmiColor,
      bmr: Math.round(baseBmr),
      tdee,
      targetCalories,
      targetProtein,
      targetCarbs,
      targetFat
    };
  }, [profile]);

  const todayStats = useMemo(() => {
    const consumedCalories = foodLog.reduce((sum, item) => sum + Number(item.calories || 0), 0);
    const consumedProtein = foodLog.reduce((sum, item) => sum + Number(item.protein || 0), 0);
    const consumedCarbs = foodLog.reduce((sum, item) => sum + Number(item.carbs || 0), 0);
    const consumedFat = foodLog.reduce((sum, item) => sum + Number(item.fat || 0), 0);
    const spentToday = foodLog.reduce((sum, item) => sum + Number(item.price || 0), 0);

    const todayBurned = workouts
      .filter((w) => w.date === 'วันนี้')
      .reduce((sum, w) => sum + Number(w.calories || 0), 0);
    const todayExerciseMins = workouts
      .filter((w) => w.date === 'วันนี้')
      .reduce((sum, w) => sum + Number(w.duration || 0), 0);

    const remainingCalories = healthMetrics.targetCalories + todayBurned - consumedCalories;
    const remainingBudget = profile.dailyBudget - spentToday;

    return {
      consumedCalories,
      consumedProtein,
      consumedCarbs,
      consumedFat,
      spentToday,
      remainingBudget,
      todayBurned,
      todayExerciseMins,
      remainingCalories
    };
  }, [foodLog, workouts, healthMetrics, profile.dailyBudget]);

  const handleAddFoodToLog = (foodItem, mealCategory = 'มื้อกลางวัน') => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: foodItem.name,
      calories: Number(foodItem.calories) || 0,
      protein: Number(foodItem.protein) || 0,
      carbs: Number(foodItem.carbs) || 0,
      fat: Number(foodItem.fat) || 0,
      price: Number(foodItem.price) || 0,
      meal: mealCategory,
      time: timeStr
    };
    setFoodLog((prev) => [newEntry, ...prev]);
    showToast(`เพิ่ม "${foodItem.name}" ลงบันทึกอาหาร (${mealCategory}) แล้ว!`);
  };

  const handleRemoveFoodLog = (id) => {
    setFoodLog((prev) => prev.filter((item) => item.id !== id));
    showToast('ลบรายการอาหารเรียบร้อยแล้ว', 'info');
  };

  const handleToggleSaveRestaurant = (restId) => {
    setSavedRestaurantIds((prev) => {
      const exists = prev.includes(restId);
      if (exists) {
        showToast('นำร้านออกจากรายการที่บันทึกแล้ว', 'info');
        return prev.filter((id) => id !== restId);
      } else {
        showToast('บันทึกร้านโปรดเรียบร้อยแล้ว!');
        return [...prev, restId];
      }
    });
  };

  const handleToggleSaveBudgetMeal = (mealItem) => {
    setSavedBudgetMeals((prev) => {
      const exists = prev.some((m) => m.id === mealItem.id);
      if (exists) {
        showToast('นำเมนูออกจากรายการโปรดแล้ว', 'info');
        return prev.filter((m) => m.id !== mealItem.id);
      } else {
        showToast(`บันทึกเมนู "${mealItem.name}" ลงโปรไฟล์แล้ว!`);
        return [...prev, mealItem];
      }
    });
  };

  const handleAddRestaurantReview = (restId, rating, text) => {
    if (!text.trim()) return;
    const newReview = {
      id: `rev-${Date.now()}`,
      user: `${profile.name || 'นิสิต มศว'} ${profile.faculty.split(' ')[0]}`,
      rating: Number(rating),
      text: text.trim(),
      date: 'เมื่อสักครู่'
    };

    setRestaurants((prev) =>
      prev.map((r) => {
        if (r.id !== restId) return r;
        const newCount = r.reviewCount + 1;
        const newAvg = Number(((r.rating * r.reviewCount + Number(rating)) / newCount).toFixed(1));
        const updated = {
          ...r,
          rating: newAvg,
          reviewCount: newCount,
          reviews: [newReview, ...r.reviews]
        };
        if (selectedRestaurant?.id === restId) {
          setSelectedRestaurant(updated);
        }
        return updated;
      })
    );

    const targetRest = restaurants.find((r) => r.id === restId);
    if (targetRest) {
      const syncedPost = {
        id: `post-${Date.now()}`,
        author: `${profile.name || 'นิสิต มศว'} (${profile.faculty})`,
        avatarColor: 'bg-emerald-800',
        category: 'ร้านเด็ดรอบ มศว',
        title: `รีวิวร้าน ${targetRest.name} (${rating} ดาว)`,
        restaurantName: targetRest.name,
        price: targetRest.avgPrice,
        rating: Number(rating),
        image: targetRest.image,
        content: text.trim(),
        likes: 1,
        liked: true,
        saved: false,
        timestamp: 'เมื่อสักครู่',
        comments: []
      };
      setCommunityPosts((prev) => [syncedPost, ...prev]);
    }

    showToast('ส่งรีวิวสำเร็จ! รีวิวถูกแชร์ไปยังหน้าคอมมูนิตี้ด้วย');
  };

  const handleResetDemoData = () => {
    setRestaurants(INITIAL_RESTAURANTS);
    setSavedRestaurantIds(['rest-1', 'rest-3']);
    setSavedBudgetMeals([BUDGET_ITEMS[3], BUDGET_ITEMS[6]]);
    setProfile(INITIAL_USER_PROFILE);
    setFoodLog(INITIAL_FOOD_LOG);
    setWorkouts(INITIAL_WORKOUTS);
    setCommunityPosts(INITIAL_COMMUNITY_POSTS);
    setHasCompletedOnboarding(false);
    showToast('รีเซ็ตข้อมูลและเปิดหน้ากรอกข้อมูลเริ่มต้นใหม่แล้ว!');
  };

  // แสดงหน้ากรอกข้อมูลก่อนเข้าหน้าเว็บหลัก หากยังไม่เสร็จ Onboarding
  if (!hasCompletedOnboarding) {
    return <OnboardingScreen profile={profile} onCompleteOnboarding={handleCompleteOnboarding} />;
  }

  const navItems = [
    { id: 'home', label: 'หน้าแรก', icon: Home },
    { id: 'explore', label: 'ค้นหาร้านอาหาร', icon: Search },
    { id: 'budget', label: 'วางแผนงบอาหาร', icon: Wallet },
    { id: 'health', label: 'สุขภาพของฉัน', icon: HeartPulse },
    { id: 'fitness', label: 'ออกกำลังกาย', icon: Dumbbell },
    { id: 'community', label: 'คอมมูนิตี้', icon: Users },
    { id: 'profile', label: 'โปรไฟล์', icon: User }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 font-['Prompt',sans-serif] pb-20 lg:pb-0">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Prompt', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {toast && (
        <div className="fixed top-4 right-4 z-50 max-w-sm animate-bounce">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border ${
              toast.type === 'info'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-[#1B4332] text-white border-emerald-600'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 text-[#52B788] shrink-0" />
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Utensils className="w-5 h-5 text-[#D8F3DC]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-[#1B4332]">Eat Around SWU</span>
                <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#D8F3DC] text-[#1B4332]">
                  ประสานมิตร
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">สวัสดี {profile.name || 'นิสิต มศว'}</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 bg-[#F4F1EA] p-1 rounded-2xl">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#1B4332] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#1B4332] hover:bg-white/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('budget')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-xs font-medium hover:bg-orange-100 transition"
            >
              <Wallet className="w-3.5 h-3.5 text-[#F77F00]" />
              <span>เหลือ {todayStats.remainingBudget} ฿</span>
            </button>
            <button
              onClick={() => setActiveTab('health')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#D8F3DC]/60 border border-[#52B788]/30 text-[#1B4332] text-xs font-medium hover:bg-[#D8F3DC] transition"
            >
              <Flame className="w-3.5 h-3.5 text-[#F77F00]" />
              <span>เหลือ {Math.max(0, todayStats.remainingCalories)} kcal</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'home' && (
          <HomePage
            restaurants={restaurants}
            savedRestaurantIds={savedRestaurantIds}
            onToggleSaveRestaurant={handleToggleSaveRestaurant}
            onSelectRestaurant={setSelectedRestaurant}
            onNavigate={setActiveTab}
            onQuickCategory={(cat) => {
              setExploreCategory(cat);
              setActiveTab('explore');
            }}
            onQuickSearch={(query) => {
              setExploreSearch(query);
              setActiveTab('explore');
            }}
            todayStats={todayStats}
            profile={profile}
            healthMetrics={healthMetrics}
            communityPosts={communityPosts}
            onAddFoodToLog={handleAddFoodToLog}
          />
        )}

        {activeTab === 'explore' && (
          <ExplorePage
            restaurants={restaurants}
            search={exploreSearch}
            setSearch={setExploreSearch}
            category={exploreCategory}
            setCategory={setExploreCategory}
            priceFilter={explorePriceFilter}
            setPriceFilter={setExplorePriceFilter}
            locationFilter={exploreLocation}
            setLocationFilter={setExploreLocation}
            sortBy={exploreSort}
            setSortBy={setExploreSort}
            viewMode={exploreViewMode}
            setViewMode={setExploreViewMode}
            savedRestaurantIds={savedRestaurantIds}
            onToggleSave={handleToggleSaveRestaurant}
            onSelectRestaurant={setSelectedRestaurant}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetPlannerPage
            budgetAmount={budgetAmount}
            setBudgetAmount={setBudgetAmount}
            budgetMode={budgetMode}
            setBudgetMode={setBudgetMode}
            sourceFilter={budgetSourceFilter}
            setSourceFilter={setBudgetSourceFilter}
            sortBy={budgetSortBy}
            setSortBy={setBudgetSortBy}
            customTray={customTray}
            setCustomTray={setCustomTray}
            onAddFoodToLog={handleAddFoodToLog}
            savedBudgetMeals={savedBudgetMeals}
            onToggleSaveBudgetMeal={handleToggleSaveBudgetMeal}
            onShareComboToCommunity={(comboTitle, totalCost, totalCals, items) => {
              const newPost = {
                id: `post-${Date.now()}`,
                author: `${profile.name} (${profile.faculty})`,
                avatarColor: 'bg-[#1B4332]',
                category: totalCost <= 50 ? 'งบไม่เกิน 50 บาท' : 'งบไม่เกิน 100 บาท',
                title: comboTitle,
                restaurantName: 'จัดเซตจาก Budget Meal Planner',
                price: totalCost,
                rating: 5,
                image: items[0]?.image || BUDGET_ITEMS[0].image,
                content: `จัดเซตประหยัดงบได้ทั้งหมด ${items.length} อย่าง: ${items
                  .map((i) => i.name)
                  .join(' + ')} รวมราคาประมาณ ${totalCost} บาท (พลังงานรวม ~${totalCals} kcal) คุ้มสุดๆ!`,
                likes: 1,
                liked: true,
                saved: false,
                timestamp: 'เมื่อสักครู่',
                comments: []
              };
              setCommunityPosts((prev) => [newPost, ...prev]);
              showToast('แชร์เซตอาหารประหยัดงบลงคอมมูนิตี้เรียบร้อย!');
              setActiveTab('community');
            }}
          />
        )}

        {activeTab === 'health' && (
          <HealthDashboardPage
            profile={profile}
            setProfile={setProfile}
            healthMetrics={healthMetrics}
            todayStats={todayStats}
            foodLog={foodLog}
            onAddFood={handleAddFoodToLog}
            onRemoveFood={handleRemoveFoodLog}
            showToast={showToast}
          />
        )}

        {activeTab === 'fitness' && (
          <FitnessPage
            workouts={workouts}
            setWorkouts={setWorkouts}
            todayStats={todayStats}
            healthMetrics={healthMetrics}
            onNavigate={setActiveTab}
            showToast={showToast}
          />
        )}

        {activeTab === 'community' && (
          <CommunityPage
            posts={communityPosts}
            setPosts={setCommunityPosts}
            profile={profile}
            showToast={showToast}
          />
        )}

        {activeTab === 'profile' && (
          <>
            <ProfilePage
              profile={profile}
              setProfile={setProfile}
              healthMetrics={healthMetrics}
              restaurants={restaurants}
              savedRestaurantIds={savedRestaurantIds}
              onToggleSaveRestaurant={handleToggleSaveRestaurant}
              onSelectRestaurant={setSelectedRestaurant}
              savedBudgetMeals={savedBudgetMeals}
              onToggleSaveBudgetMeal={handleToggleSaveBudgetMeal}
              onAddFoodToLog={handleAddFoodToLog}
              foodLog={foodLog}
              workouts={workouts}
              onResetDemoData={handleResetDemoData}
              onReopenOnboarding={() => setHasCompletedOnboarding(false)}
              showToast={showToast}
            />

            <div className="max-w-5xl mx-auto px-4 pb-8">
              <ResearchExportCard
                foodLogs={foodLog}
                exerciseLogs={workouts}
                savedRestaurants={savedRestaurantIds}
                savedMeals={savedBudgetMeals}
                profile={profile}
                bmi={healthMetrics?.bmi ?? '-'}
                tdee={healthMetrics?.tdee ?? '-'}
              />
            </div>
          </>
        )}
      </main>

      {selectedRestaurant && (
        <RestaurantDetailModal
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          isSaved={savedRestaurantIds.includes(selectedRestaurant.id)}
          onToggleSave={() => handleToggleSaveRestaurant(selectedRestaurant.id)}
          onAddMenuToLog={(menu) => handleAddFoodToLog(menu, 'มื้อกลางวัน')}
          onSubmitReview={(rating, text) => handleAddRestaurantReview(selectedRestaurant.id, rating, text)}
        />
      )}

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-1 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 px-1.5 rounded-xl min-w-[46px] transition-all ${
                  isActive ? 'text-[#1B4332] font-semibold' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div
                  className={`p-1.5 rounded-xl mb-0.5 transition-all ${
                    isActive ? 'bg-[#D8F3DC] text-[#1B4332]' : ''
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] leading-tight truncate max-w-[54px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

// ============================================================================
// 1. HOME PAGE
// ============================================================================

function HomePage({
  restaurants,
  savedRestaurantIds,
  onToggleSaveRestaurant,
  onSelectRestaurant,
  onNavigate,
  onQuickCategory,
  onQuickSearch,
  todayStats,
  profile,
  healthMetrics,
  communityPosts,
  onAddFoodToLog
}) {
  const [heroSearch, setHeroSearch] = useState('');
  const [quickBudget, setQuickBudget] = useState(60);

  const quickBudgetMatches = useMemo(() => {
    return BUDGET_ITEMS.filter((item) => item.price <= quickBudget).slice(0, 3);
  }, [quickBudget]);

  const quickCategories = [
    { label: 'อาหารตามสั่ง', icon: '🍳', color: 'bg-orange-50 text-orange-800 border-orange-200' },
    { label: 'ก๋วยเตี๋ยว', icon: '🍜', color: 'bg-amber-50 text-amber-800 border-amber-200' },
    { label: 'อาหารสุขภาพ', icon: '🥗', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    { label: 'คาเฟ่ & เครื่องดื่ม', icon: '🧋', color: 'bg-teal-50 text-teal-800 border-teal-200' },
    { label: 'อาหารอีสาน', icon: '🌶️', color: 'bg-rose-50 text-rose-800 border-rose-200' },
    { label: 'อาหารญี่ปุ่น', icon: '🍱', color: 'bg-sky-50 text-sky-800 border-sky-200' },
    { label: 'อาหารไทย', icon: '🍛', color: 'bg-lime-50 text-lime-800 border-lime-200' }
  ];

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(heroSearch);
  };

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#1B4332] text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#52B788]/20 blur-2xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-16 w-64 h-64 rounded-full bg-[#F77F00]/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-medium text-[#D8F3DC]">
            <Sparkles className="w-3.5 h-3.5 text-[#F77F00]" />
            <span>ยินดีต้อนรับ {profile.name || 'นิสิต มศว'} • มศว ประสานมิตร</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
            มื้อนี้กินอะไรดีรอบ มศว? <br />
            <span className="text-[#D8F3DC]">กินฉลาด ประหยัดงบ สุขภาพดี</span>
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl">
            ค้นหาร้านอร่อยราคาประหยัดรอบประสานมิตร วางแผนมื้ออาหารตามงบในกระเป๋า พร้อมคำนวณแคลอรีและติดตามการออกกำลังกายครบในที่เดียว
          </p>

          <form onSubmit={handleHeroSearchSubmit} className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="ค้นหาชื่อร้าน, เมนู (เช่น กะเพรา, อกไก่, ตลาดนัด มศว)..."
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F77F00] shadow-md"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-2xl bg-[#F77F00] hover:bg-[#e07200] text-white font-semibold text-sm shadow-lg transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <span>ค้นหาเลย</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          onClick={() => onNavigate('budget')}
          className="cursor-pointer bg-white rounded-2xl p-4 border border-slate-100 shadow-xs hover:shadow-md transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-[#F77F00]">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500">งบอาหารคงเหลือวันนี้</p>
              <p className="text-xl font-bold text-slate-800">
                {todayStats.remainingBudget}{' '}
                <span className="text-xs font-normal text-slate-400">/ {profile.dailyBudget} บาท</span>
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </div>

        <div
          onClick={() => onNavigate('health')}
          className="cursor-pointer bg-white rounded-2xl p-4 border border-slate-100 shadow-xs hover:shadow-md transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#D8F3DC] flex items-center justify-center text-[#1B4332]">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500">แคลอรีที่กินได้อีกวันนี้</p>
              <p className="text-xl font-bold text-[#1B4332]">
                {Math.max(0, todayStats.remainingCalories)}{' '}
                <span className="text-xs font-normal text-slate-400">
                  / {healthMetrics.targetCalories} kcal
                </span>
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </div>

        <div
          onClick={() => onNavigate('fitness')}
          className="cursor-pointer bg-white rounded-2xl p-4 border border-slate-100 shadow-xs hover:shadow-md transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500">ออกกำลังกายวันนี้</p>
              <p className="text-xl font-bold text-slate-800">
                {todayStats.todayExerciseMins}{' '}
                <span className="text-xs font-normal text-slate-400">
                  นาที (-{todayStats.todayBurned} kcal)
                </span>
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#1B4332]">เลือกตามหมวดหมู่อาหาร</h2>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-medium text-[#2D6A4F] hover:underline flex items-center gap-1"
          >
            ดูทั้งหมด <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {quickCategories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => onQuickCategory(cat.label)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-medium shrink-0 transition hover:scale-[1.02] ${cat.color}`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-900/10 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#F77F00] text-xs font-semibold">
                ตัวช่วยสิ้นเดือน
              </span>
              <h2 className="text-lg font-bold text-[#1B4332]">มีงบเท่านี้ กินอะไรได้บ้าง?</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              เลือกงบประมาณต่อมื้อ เพื่อดูเมนูแนะนำจากร้านรอบ มศว, 7-Eleven และทำกินเอง (ราคาประมาณการ)
            </p>
          </div>
          <button
            onClick={() => onNavigate('budget')}
            className="px-4 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-medium hover:bg-[#2D6A4F] transition self-start sm:self-auto"
          >
            เปิดเครื่องมือจัดเซตอาหาร →
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[40, 50, 60, 80, 100, 150].map((amt) => (
            <button
              key={amt}
              onClick={() => setQuickBudget(amt)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                quickBudget === amt
                  ? 'bg-[#F77F00] text-white shadow-sm'
                  : 'bg-[#F4F1EA] text-slate-700 hover:bg-orange-100'
              }`}
            >
              ไม่เกิน {amt} ฿
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {quickBudgetMatches.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-100 bg-[#FAF8F5] p-3.5 flex flex-col justify-between gap-3"
            >
              <div className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white text-[#2D6A4F] border border-emerald-100">
                    {item.source}
                  </span>
                  <h3 className="font-semibold text-sm text-slate-800 line-clamp-2 mt-1">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ~{item.calories} kcal • โปรตีน {item.protein}g
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
                <div>
                  <span className="text-base font-bold text-[#F77F00]">~{item.price} ฿</span>
                  <span className="text-[11px] text-emerald-700 ml-2">
                    (เหลือทอน {quickBudget - item.price} ฿)
                  </span>
                </div>
                <button
                  onClick={() => onAddFoodToLog(item)}
                  className="px-3 py-1.5 rounded-xl bg-[#1B4332] text-white text-xs font-medium hover:bg-[#2D6A4F] transition flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> บันทึกกิน
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#1B4332]">ร้านยอดฮิตรอบ มศว ประสานมิตร</h2>
            <p className="text-xs text-slate-500">ข้อมูลร้านค้าและราคาเป็นตัวอย่างประกอบการใช้งาน</p>
          </div>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-semibold text-[#F77F00] hover:underline flex items-center gap-1"
          >
            ดูร้านทั้งหมด ({restaurants.length}) <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {restaurants.slice(0, 4).map((rest) => (
            <RestaurantCard
              key={rest.id}
              restaurant={rest}
              isSaved={savedRestaurantIds.includes(rest.id)}
              onToggleSave={() => onToggleSaveRestaurant(rest.id)}
              onClick={() => onSelectRestaurant(rest)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#1B4332]">รีวิว & ไอเดียประหยัดงบจากชาว มศว</h2>
            <p className="text-xs text-slate-500">แชร์พิกัดของอร่อยและสูตรประหยัดโดยนิสิต</p>
          </div>
          <button
            onClick={() => onNavigate('community')}
            className="text-xs font-semibold text-[#2D6A4F] hover:underline flex items-center gap-1"
          >
            ไปที่คอมมูนิตี้ <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communityPosts.slice(0, 3).map((post) => (
            <div
              key={post.id}
              onClick={() => onNavigate('community')}
              className="cursor-pointer bg-white rounded-2xl p-4 border border-slate-100 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#D8F3DC] text-[#1B4332]">
                    {post.category}
                  </span>
                  <span className="text-xs font-bold text-[#F77F00]">~{post.price} ฿</span>
                </div>
                <h3 className="font-bold text-sm text-slate-800 line-clamp-2">{post.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{post.content}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
                <span className="truncate max-w-[160px]">{post.author}</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-rose-500 font-medium">
                    <Heart className="w-3.5 h-3.5 fill-rose-500" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> {post.comments.length}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 2. EXPLORE PAGE
// ============================================================================

function ExplorePage({
  restaurants,
  search,
  setSearch,
  category,
  setCategory,
  priceFilter,
  setPriceFilter,
  locationFilter,
  setLocationFilter,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  savedRestaurantIds,
  onToggleSave,
  onSelectRestaurant
}) {
  const [selectedMapPin, setSelectedMapPin] = useState(restaurants[0]?.id || null);

  const filteredRestaurants = useMemo(() => {
    return restaurants
      .filter((r) => {
        if (search.trim()) {
          const q = search.toLowerCase();
          const matchName = r.name.toLowerCase().includes(q);
          const matchCat = r.category.toLowerCase().includes(q);
          const matchLoc = r.location.toLowerCase().includes(q);
          const matchMenu = r.menus.some((m) => m.name.toLowerCase().includes(q));
          if (!matchName && !matchCat && !matchLoc && !matchMenu) return false;
        }
        if (category !== 'ทั้งหมด' && r.category !== category) return false;
        if (priceFilter !== 'ทั้งหมด' && r.priceRange !== priceFilter) return false;
        if (locationFilter !== 'ทั้งหมด' && r.location !== locationFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'price_asc') return a.avgPrice - b.avgPrice;
        if (sortBy === 'distance') return a.distanceMeters - b.distanceMeters;
        return b.reviewCount - a.reviewCount;
      });
  }, [restaurants, search, category, priceFilter, locationFilter, sortBy]);

  const activePinRestaurant = useMemo(
    () => restaurants.find((r) => r.id === selectedMapPin) || filteredRestaurants[0],
    [restaurants, selectedMapPin, filteredRestaurants]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1B4332]">ค้นหาร้านอาหารรอบ มศว ประสานมิตร</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            สำรวจร้านเด็ด ราคานิสิต รอบซอยประสานมิตร ตลาดนัด มศว และประตู 4 (ข้อมูลตัวอย่างเพื่อการวางแผน)
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 self-start">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              viewMode === 'grid' ? 'bg-[#1B4332] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <LayoutGrid className="w-4 h-4" /> มุมมองรายการ
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              viewMode === 'map' ? 'bg-[#1B4332] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <MapPin className="w-4 h-4" /> แผนที่รอบ มศว
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาชื่อร้าน, เมนูอาหาร, ทำเล..."
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 text-sm focus:outline-none focus:border-[#1B4332]"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-2">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 text-sm focus:outline-none focus:border-[#1B4332]"
            >
              <option value="ทั้งหมด">ทุกระดับราคา</option>
              <option value="ต่ำกว่า 50 บาท">ต่ำกว่า 50 บาท</option>
              <option value="50–80 บาท">50–80 บาท</option>
              <option value="81–120 บาท">81–120 บาท</option>
              <option value="มากกว่า 120 บาท">มากกว่า 120 บาท</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 text-sm focus:outline-none focus:border-[#1B4332]"
            >
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'ทั้งหมด' ? 'ทุกโซนรอบ มศว' : loc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 text-sm focus:outline-none focus:border-[#1B4332]"
            >
              <option value="recommended">เรียง: แนะนำ</option>
              <option value="rating">เรียง: คะแนนสูงสุด</option>
              <option value="price_asc">เรียง: ราคาต่ำสุด</option>
              <option value="distance">เรียง: ใกล้ มศว ที่สุด</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {FOOD_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition ${
                category === cat
                  ? 'bg-[#1B4332] text-white'
                  : 'bg-[#F4F1EA] text-slate-600 hover:bg-[#D8F3DC] hover:text-[#1B4332]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>พบ {filteredRestaurants.length} ร้านอาหารที่ตรงกับเงื่อนไข</span>
        {(search || category !== 'ทั้งหมด' || priceFilter !== 'ทั้งหมด' || locationFilter !== 'ทั้งหมด') && (
          <button
            onClick={() => {
              setSearch('');
              setCategory('ทั้งหมด');
              setPriceFilter('ทั้งหมด');
              setLocationFilter('ทั้งหมด');
            }}
            className="text-[#F77F00] font-medium hover:underline"
          >
            ล้างตัวกรองทั้งหมด
          </button>
        )}
      </div>

      {viewMode === 'grid' ? (
        filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredRestaurants.map((rest) => (
              <RestaurantCard
                key={rest.id}
                restaurant={rest}
                isSaved={savedRestaurantIds.includes(rest.id)}
                onToggleSave={() => onToggleSave(rest.id)}
                onClick={() => onSelectRestaurant(rest)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 space-y-3">
            <Search className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-700">ไม่พบร้านอาหารที่ค้นหา</h3>
            <p className="text-xs text-slate-500">ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองหมวดหมู่ดูนะ</p>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-[#E9F5EE] rounded-3xl border-2 border-[#52B788]/40 p-4 relative min-h-[420px] overflow-hidden shadow-inner">
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              <div className="absolute top-[25%] left-0 right-0 h-6 bg-white border-y border-slate-300" />
              <div className="absolute top-0 bottom-0 left-[48%] w-7 bg-white border-x border-slate-300" />
              <div className="absolute top-[65%] left-[20%] right-0 h-5 bg-white border-y border-slate-300" />
            </div>

            <div className="absolute top-[30%] left-[28%] w-[32%] h-[32%] rounded-2xl bg-[#1B4332]/15 border-2 border-dashed border-[#1B4332] flex flex-col items-center justify-center p-2 text-center pointer-events-none">
              <span className="text-xs font-bold text-[#1B4332]">มศว ประสานมิตร</span>
              <span className="text-[10px] text-[#2D6A4F]">อาคารนวัตกรรมฯ / ตลาดนัด</span>
            </div>

            <span className="absolute top-3 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-semibold text-[#1B4332] shadow-xs">
              แผนผังจำลองพิกัดร้านรอบ มศว (กดที่หมุดเพื่อดูร้าน)
            </span>

            {filteredRestaurants.map((rest) => {
              const isSelected = activePinRestaurant?.id === rest.id;
              return (
                <button
                  key={rest.id}
                  onClick={() => setSelectedMapPin(rest.id)}
                  style={{ left: `${rest.mapCoords.x}%`, top: `${rest.mapCoords.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center group transition-transform ${
                    isSelected ? 'scale-110 z-20' : 'hover:scale-105'
                  }`}
                >
                  <div
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold shadow-md whitespace-nowrap mb-1 transition ${
                      isSelected
                        ? 'bg-[#F77F00] text-white'
                        : 'bg-white text-[#1B4332] border border-emerald-200'
                    }`}
                  >
                    {rest.name.slice(0, 16)}... ({rest.avgPrice}฿)
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shadow-lg border-2 border-white ${
                      isSelected ? 'bg-[#F77F00] text-white' : 'bg-[#1B4332] text-white'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 space-y-4">
            {activePinRestaurant && (
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                <img
                  src={activePinRestaurant.image}
                  alt={activePinRestaurant.name}
                  className="w-full h-44 object-cover rounded-2xl"
                />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#D8F3DC] text-[#1B4332]">
                      {activePinRestaurant.category}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                      <Star className="w-4 h-4 fill-amber-400" /> {activePinRestaurant.rating}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mt-2">{activePinRestaurant.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#F77F00]" /> {activePinRestaurant.distance}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {activePinRestaurant.description}
                  </p>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={() => onSelectRestaurant(activePinRestaurant)}
                    className="w-full py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#2D6A4F] transition"
                  >
                    ดูเมนูและราคาทั้งหมด
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      activePinRestaurant.name + ' มศว ประสานมิตร กรุงเทพ'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-orange-50 text-[#F77F00] border border-orange-200 text-sm font-semibold hover:bg-orange-100 transition flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" /> เปิดนำทางใน Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function RestaurantCard({ restaurant, isSaved, onToggleSave, onClick }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group">
      <div>
        <div className="relative h-44 overflow-hidden cursor-pointer" onClick={onClick}>
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="px-2.5 py-1 rounded-xl bg-white/95 backdrop-blur-xs text-[11px] font-semibold text-[#1B4332] shadow-xs">
              {restaurant.category}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-xs hover:scale-110 transition"
          >
            <Bookmark
              className={`w-4 h-4 ${isSaved ? 'fill-[#F77F00] text-[#F77F00]' : 'text-slate-600'}`}
            />
          </button>
          <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-xl bg-[#F77F00] text-white text-xs font-bold shadow-md">
            ~{restaurant.avgPrice} ฿
          </div>
        </div>

        <div className="p-4 cursor-pointer" onClick={onClick}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-slate-400">ข้อมูลตัวอย่าง</span>
            <span className="flex items-center gap-1 font-semibold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400" /> {restaurant.rating} ({restaurant.reviewCount})
            </span>
          </div>
          <h3 className="font-bold text-base text-slate-800 line-clamp-1 group-hover:text-[#1B4332]">
            {restaurant.name}
          </h3>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-[#52B788] shrink-0" />
            <span>{restaurant.distance}</span>
          </p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#FAF8F5] text-slate-600">
          {restaurant.priceRange}
        </span>
        <button
          onClick={onClick}
          className="text-xs font-semibold text-[#1B4332] hover:text-[#F77F00] flex items-center gap-0.5"
        >
          ดูเมนู <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function RestaurantDetailModal({
  restaurant,
  onClose,
  isSaved,
  onToggleSave,
  onAddMenuToLog,
  onSubmitReview
}) {
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    onSubmitReview(reviewRating, reviewText);
    setReviewText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
        <div className="relative h-56 sm:h-64">
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div className="bg-white/95 backdrop-blur-xs px-4 py-2.5 rounded-2xl shadow-md">
              <span className="text-[11px] font-semibold text-[#2D6A4F]">{restaurant.category}</span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{restaurant.name}</h2>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="space-y-1 text-xs text-slate-600">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#F77F00]" />
                <span>{restaurant.address}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#2D6A4F]" />
                <span>เวลาเปิด-ปิด: {restaurant.hours}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onToggleSave}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
                  isSaved
                    ? 'bg-orange-50 border-orange-200 text-[#F77F00]'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#F77F00]' : ''}`} />
                <span>{isSaved ? 'บันทึกแล้ว' : 'บันทึกร้าน'}</span>
              </button>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  restaurant.name + ' มศว ประสานมิตร'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#2D6A4F] transition flex items-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" /> เปิด Google Maps
              </a>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{restaurant.description}</p>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#1B4332]">เมนูแนะนำ & โภชนาการโดยประมาณ</h3>
              <span className="text-[11px] text-slate-400">*ค่าแคลอรีและราคาเป็นค่าประมาณการ</span>
            </div>

            <div className="space-y-2.5">
              {restaurant.menus.map((menu) => (
                <div
                  key={menu.id}
                  className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">{menu.name}</h4>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                      <span className="font-bold text-[#F77F00]">~{menu.price} บาท</span>
                      <span>•</span>
                      <span>~{menu.calories} kcal</span>
                      <span>•</span>
                      <span className="text-emerald-700">โปรตีน {menu.protein}g</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onAddMenuToLog(menu)}
                    className="px-3.5 py-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-medium flex items-center justify-center gap-1.5 shrink-0 transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> เพิ่มลงบันทึกอาหาร
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#1B4332]">รีวิวจากนิสิต ({restaurant.reviewCount})</h3>
              <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                <Star className="w-4 h-4 fill-amber-400" /> {restaurant.rating} / 5.0
              </div>
            </div>

            <form onSubmit={handleReviewSubmit} className="bg-[#F4F1EA] p-3.5 rounded-2xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">ให้คะแนนร้านนี้:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button type="button" key={num} onClick={() => setReviewRating(num)} className="p-0.5">
                      <Star
                        className={`w-5 h-5 ${
                          num <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="เขียนรีวิวรสชาติ ปริมาณ หรือความคุ้มค่า..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-white text-xs border border-slate-200 focus:outline-none focus:border-[#1B4332]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#F77F00] text-white text-xs font-semibold hover:bg-[#e07200] transition"
                >
                  ส่งรีวิว
                </button>
              </div>
            </form>

            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {restaurant.reviews.map((rev) => (
                <div key={rev.id} className="p-3 rounded-2xl bg-slate-50 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{rev.user}</span>
                    <span className="text-amber-500 font-bold">
                      ★ {rev.rating} • {rev.date}
                    </span>
                  </div>
                  <p className="text-slate-600">{rev.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. BUDGET PLANNER PAGE
// ============================================================================

function BudgetPlannerPage({
  budgetAmount,
  setBudgetAmount,
  budgetMode,
  setBudgetMode,
  sourceFilter,
  setSourceFilter,
  sortBy,
  setSortBy,
  customTray,
  setCustomTray,
  onAddFoodToLog,
  savedBudgetMeals,
  onToggleSaveBudgetMeal,
  onShareComboToCommunity
}) {
  const [comboName, setComboName] = useState('เซตอิ่มคุ้มประหยัดงบเด็ก มศว');

  const recommendedItems = useMemo(() => {
    return BUDGET_ITEMS.filter((item) => {
      if (item.price > budgetAmount) return false;
      if (sourceFilter !== 'all' && item.sourceKey !== sourceFilter) return false;
      if (sortBy === 'healthy' && !item.isHealthy) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'lowest') return a.price - b.price;
      if (sortBy === 'filling') return b.fillingScore - a.fillingScore || a.price - b.price;
      if (sortBy === 'protein') return b.protein - a.protein;
      if (sortBy === 'healthy') return a.calories - b.calories;
      return a.price - b.price;
    });
  }, [budgetAmount, sourceFilter, sortBy]);

  const trayTotals = useMemo(() => {
    const totalCost = customTray.reduce((sum, i) => sum + i.price, 0);
    const totalCalories = customTray.reduce((sum, i) => sum + i.calories, 0);
    const totalProtein = customTray.reduce((sum, i) => sum + i.protein, 0);
    const totalCarbs = customTray.reduce((sum, i) => sum + i.carbs, 0);
    const totalFat = customTray.reduce((sum, i) => sum + i.fat, 0);
    const remaining = budgetAmount - totalCost;
    return { totalCost, totalCalories, totalProtein, totalCarbs, totalFat, remaining };
  }, [customTray, budgetAmount]);

  const addToTray = (item) => {
    setCustomTray((prev) => [...prev, { ...item, trayUid: `${item.id}-${Date.now()}` }]);
  };

  const removeFromTray = (trayUid) => {
    setCustomTray((prev) => prev.filter((i) => i.trayUid !== trayUid));
  };

  const handleLogEntireTray = () => {
    if (customTray.length === 0) return;
    onAddFoodToLog(
      {
        name: `${comboName} (${customTray.map((i) => i.name).join(' + ')})`,
        calories: trayTotals.totalCalories,
        protein: trayTotals.totalProtein,
        carbs: trayTotals.totalCarbs,
        fat: trayTotals.totalFat,
        price: trayTotals.totalCost
      },
      'มื้อกลางวัน'
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1B4332]">วางแผนงบอาหาร (Budget Meal Planner)</h1>
        <p className="text-xs sm:text-sm text-slate-500">
          กำหนดงบประมาณที่ต้องการ ระบบจะแนะนำมื้ออาหารจาก 3 แหล่ง พร้อมเครื่องมือจับคู่เมนูให้ไม่เกินงบ (ราคาประมาณการ)
        </p>
      </div>

      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-900/10 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-[#F4F1EA] p-1 rounded-2xl self-start">
            <button
              onClick={() => {
                setBudgetMode('meal');
                if (budgetAmount > 150) setBudgetAmount(80);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                budgetMode === 'meal' ? 'bg-[#1B4332] text-white' : 'text-slate-600'
              }`}
            >
              งบต่อมื้อ (Per Meal)
            </button>
            <button
              onClick={() => {
                setBudgetMode('day');
                if (budgetAmount < 100) setBudgetAmount(150);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                budgetMode === 'day' ? 'bg-[#1B4332] text-white' : 'text-slate-600'
              }`}
            >
              งบทั้งวัน (Per Day)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-600">กำหนดงบเอง:</span>
            <div className="relative w-32">
              <input
                type="number"
                min="10"
                max="1000"
                value={budgetAmount}
                onChange={(e) => setBudgetAmount(Math.max(0, Number(e.target.value)))}
                className="w-full pl-3 pr-9 py-2 rounded-xl border-2 border-[#F77F00] font-bold text-base text-[#F77F00] focus:outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                บาท
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 mr-1">งบยอดนิยม:</span>
          {[40, 50, 60, 80, 100, 150, 200].map((preset) => (
            <button
              key={preset}
              onClick={() => setBudgetAmount(preset)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                budgetAmount === preset
                  ? 'bg-[#F77F00] text-white shadow-sm'
                  : 'bg-[#FAF8F5] border border-slate-200 text-slate-700 hover:border-[#F77F00]'
              }`}
            >
              {preset} บาท
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-3">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'ทั้งหมด (3 แหล่ง)' },
                { key: 'restaurant', label: 'ร้านอาหารรอบ มศว' },
                { key: 'convenience', label: '7-Eleven' },
                { key: 'homemade', label: 'ทำกินเองประหยัดงบ' }
              ].map((src) => (
                <button
                  key={src.key}
                  onClick={() => setSourceFilter(src.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                    sourceFilter === src.key
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#F4F1EA] text-slate-600 hover:bg-[#D8F3DC]'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
              <span className="text-xs text-slate-400 shrink-0">เรียงตาม:</span>
              {[
                { key: 'lowest', label: 'ราคาต่ำสุด' },
                { key: 'filling', label: 'อิ่มคุ้มที่สุด' },
                { key: 'protein', label: 'โปรตีนสูง' },
                { key: 'healthy', label: 'แคลอรีต่ำ/สุขภาพดี' }
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSortBy(s.key)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium shrink-0 border transition ${
                    sortBy === s.key
                      ? 'bg-orange-50 border-[#F77F00] text-[#F77F00]'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {recommendedItems.length > 0 ? (
            <div className="space-y-3">
              {recommendedItems.map((item) => {
                const isSaved = savedBudgetMeals.some((m) => m.id === item.id);
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-2xl object-cover shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#D8F3DC] text-[#1B4332]">
                            {item.source}
                          </span>
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-orange-50 text-[#F77F00]">
                            {item.tag}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm sm:text-base text-slate-800">{item.name}</h3>
                        <p className="text-xs text-slate-500">
                          พลังงาน ~{item.calories} kcal • โปรตีน {item.protein}g • ความอิ่ม{' '}
                          {'★'.repeat(item.fillingScore)}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-left sm:text-right">
                        <p className="text-lg font-bold text-[#F77F00]">~{item.price} ฿</p>
                        <p className="text-[11px] text-emerald-700">
                          เหลือทอน {budgetAmount - item.price} ฿
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onToggleSaveBudgetMeal(item)}
                          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50"
                        >
                          <Bookmark
                            className={`w-4 h-4 ${
                              isSaved ? 'fill-[#F77F00] text-[#F77F00]' : 'text-slate-400'
                            }`}
                          />
                        </button>
                        <button
                          onClick={() => addToTray(item)}
                          className="px-3 py-2 rounded-xl bg-[#F4F1EA] hover:bg-[#D8F3DC] text-[#1B4332] text-xs font-semibold transition flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> ใส่ถาดจัดเซต
                        </button>
                        <button
                          onClick={() => onAddFoodToLog(item)}
                          className="px-3 py-2 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-xs font-semibold transition"
                        >
                          บันทึกกิน
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-100 space-y-2">
              <p className="font-bold text-slate-700">ยังไม่มีเมนูเดี่ยวในงบ {budgetAmount} บาทตามตัวกรองนี้</p>
              <p className="text-xs text-slate-500">ลองเพิ่มงบประมาณเป็น 40–80 บาท หรือเลือกแหล่งอาหารทั้งหมด</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white rounded-3xl p-5 border-2 border-[#1B4332]/15 shadow-sm sticky top-20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-base text-[#1B4332]">จัดเซตอาหารตามใจฉัน</h2>
                <p className="text-[11px] text-slate-500">จับคู่หลายเมนูให้อยู่ในงบ {budgetAmount} บาท</p>
              </div>
            </div>
            {customTray.length > 0 && (
              <button onClick={() => setCustomTray([])} className="text-xs text-rose-500 hover:underline">
                ล้างถาด
              </button>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF8F5] space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>ราคารวมในถาด: {trayTotals.totalCost} บาท</span>
              <span className={trayTotals.remaining >= 0 ? 'text-emerald-700' : 'text-rose-600'}>
                {trayTotals.remaining >= 0
                  ? `เหลืองบอีก ${trayTotals.remaining} บาท`
                  : `เกินงบ ${Math.abs(trayTotals.remaining)} บาท!`}
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  trayTotals.remaining >= 0 ? 'bg-[#2D6A4F]' : 'bg-rose-500'
                }`}
                style={{
                  width: `${Math.min(100, budgetAmount > 0 ? (trayTotals.totalCost / budgetAmount) * 100 : 100)}%`
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 pt-1">
              <span>พลังงานรวม: ~{trayTotals.totalCalories} kcal</span>
              <span>โปรตีนรวม: {trayTotals.totalProtein}g</span>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 block mb-1">ตั้งชื่อเซตอาหารของคุณ:</label>
            <input
              type="text"
              value={comboName}
              onChange={(e) => setComboName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {customTray.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                กดปุ่ม "+ ใส่ถาดจัดเซต" จากรายการด้านซ้ายเพื่อจับคู่มื้ออาหาร
              </div>
            ) : (
              customTray.map((item, idx) => (
                <div
                  key={item.trayUid || `${item.id}-${idx}`}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#F4F1EA] text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-semibold text-slate-800 truncate">{item.name}</p>
                    <p className="text-[11px] text-slate-500">
                      ~{item.price} ฿ • {item.calories} kcal • โปรตีน {item.protein}g
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromTray(item.trayUid)}
                    className="p-1.5 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <button
              disabled={customTray.length === 0}
              onClick={handleLogEntireTray}
              className="w-full py-2.5 rounded-xl bg-[#1B4332] disabled:bg-slate-300 text-white text-xs font-semibold hover:bg-[#2D6A4F] transition flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" /> บันทึกทั้งเซตลงบันทึกอาหาร
            </button>
            <button
              disabled={customTray.length === 0}
              onClick={() =>
                onShareComboToCommunity(
                  comboName,
                  trayTotals.totalCost,
                  trayTotals.totalCalories,
                  customTray
                )
              }
              className="w-full py-2.5 rounded-xl bg-orange-50 disabled:opacity-50 text-[#F77F00] border border-orange-200 text-xs font-semibold hover:bg-orange-100 transition flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-4 h-4" /> แชร์เซตประหยัดงบนี้ลงคอมมูนิตี้
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. HEALTH DASHBOARD PAGE
// ============================================================================

function HealthDashboardPage({
  profile,
  setProfile,
  healthMetrics,
  todayStats,
  foodLog,
  onAddFood,
  onRemoveFood,
  showToast
}) {
  const [showAddFoodModal, setShowAddFoodModal] = useState(false);
  const [selectedMealTab, setSelectedMealTab] = useState('ทั้งหมด');
  const [customFood, setCustomFood] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    price: '',
    meal: 'มื้อกลางวัน'
  });

  const handleCustomFoodSubmit = (e) => {
    e.preventDefault();
    if (!customFood.name.trim() || !customFood.calories) return;
    onAddFood(customFood, customFood.meal);
    setCustomFood({
      name: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      price: '',
      meal: 'มื้อกลางวัน'
    });
    setShowAddFoodModal(false);
  };

  const caloriePercentage = Math.min(
    100,
    Math.round((todayStats.consumedCalories / Math.max(1, healthMetrics.targetCalories)) * 100)
  );

  const mealGroups = ['มื้อเช้า', 'มื้อกลางวัน', 'มื้อเย็น', 'ของว่าง'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1B4332]">สุขภาพของฉัน & บันทึกโภชนาการ</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            คำนวณค่า BMI, TDEE และติดตามแคลอรีและสารอาหารหลักในแต่ละวัน
          </p>
        </div>
        <button
          onClick={() => setShowAddFoodModal(true)}
          className="px-5 py-3 rounded-2xl bg-[#F77F00] hover:bg-[#e07200] text-white text-sm font-semibold shadow-md flex items-center gap-2 self-start"
        >
          <Plus className="w-4 h-4" /> บันทึกมื้ออาหาร
        </button>
      </div>

      <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p>
          <strong>หมายเหตุ:</strong> ค่า BMI, TDEE, แคลอรี และสารอาหารทั้งหมดเป็นค่าประมาณการเบื้องต้นเพื่อช่วยวางแผนการดูแลสุขภาพสำหรับนิสิต ไม่ใช่คำวินิจฉัยทางการแพทย์
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-[#1B4332] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#2D6A4F]" /> ข้อมูลร่างกาย & เป้าหมาย
            </h2>
            <span className="text-[11px] text-emerald-700 bg-[#D8F3DC] px-2.5 py-0.5 rounded-full font-medium">
              คำนวณอัตโนมัติ
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-slate-500 block mb-1">เพศ</label>
              <select
                value={profile.gender}
                onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
              >
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
              </select>
            </div>
            <div>
              <label className="text-slate-500 block mb-1">อายุ (ปี)</label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
              />
            </div>
            <div>
              <label className="text-slate-500 block mb-1">ส่วนสูง (ซม.)</label>
              <input
                type="number"
                value={profile.height}
                onChange={(e) => setProfile({ ...profile, height: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
              />
            </div>
            <div>
              <label className="text-slate-500 block mb-1">น้ำหนัก (กก.)</label>
              <input
                type="number"
                value={profile.weight}
                onChange={(e) => setProfile({ ...profile, weight: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
              />
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-500 block mb-1">ระดับกิจกรรมในแต่ละวัน</label>
              <select
                value={profile.activityLevel}
                onChange={(e) => setProfile({ ...profile, activityLevel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
              >
                <option value="sedentary">นั่งเรียน/นั่งทำงานเป็นหลัก (ไม่ออกกำลังกาย)</option>
                <option value="light">ออกกำลังกายเบาๆ 1-3 วัน/สัปดาห์</option>
                <option value="moderate">ออกกำลังกายปานกลาง 3-5 วัน/สัปดาห์</option>
                <option value="active">ออกกำลังกายหนัก / นักกีฬา 6-7 วัน/สัปดาห์</option>
              </select>
            </div>

            <div>
              <label className="text-slate-500 block mb-1">เป้าหมายสุขภาพของคุณ</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'lose', label: 'ลดน้ำหนัก' },
                  { key: 'maintain', label: 'รักษาน้ำหนัก' },
                  { key: 'gain', label: 'เพิ่มกล้ามเนื้อ' }
                ].map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => {
                      setProfile({ ...profile, goal: g.key });
                      showToast(`อัปเดตเป้าหมายเป็น "${g.label}" แล้ว`);
                    }}
                    className={`py-2 rounded-xl font-semibold transition ${
                      profile.goal === g.key
                        ? 'bg-[#1B4332] text-white'
                        : 'bg-[#F4F1EA] text-slate-600 hover:bg-[#D8F3DC]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-100">
              <p className="text-[11px] text-slate-500">ค่าดัชนีมวลกาย (BMI)</p>
              <p className="text-2xl font-bold text-slate-800 mt-0.5">{healthMetrics.bmi}</p>
              <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md mt-1 ${healthMetrics.bmiColor}`}>
                {healthMetrics.bmiCategory}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-100">
              <p className="text-[11px] text-slate-500">พลังงานที่ใช้ต่อวัน (TDEE)</p>
              <p className="text-2xl font-bold text-[#1B4332] mt-0.5">
                {healthMetrics.tdee} <span className="text-xs font-normal">kcal</span>
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                เป้าหมาย: <strong>{healthMetrics.targetCalories} kcal/วัน</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-[#1B4332]">สรุปแคลอรีและสารอาหารวันนี้</h2>
            <span className="text-xs font-medium text-slate-500">
              เผาผลาญเพิ่มจากการออกกำลังกาย +{todayStats.todayBurned} kcal
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#F4F1EA" strokeWidth="12" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke={todayStats.remainingCalories >= 0 ? '#2D6A4F' : '#F77F00'}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={314}
                  strokeDashoffset={314 - (314 * caloriePercentage) / 100}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[11px] text-slate-400">แคลอรีที่เหลือ</span>
                <span className="text-2xl font-bold text-[#1B4332]">
                  {Math.max(0, todayStats.remainingCalories)}
                </span>
                <span className="text-[11px] text-slate-500">kcal</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center bg-[#FAF8F5] p-3 rounded-2xl">
                <div>
                  <p className="text-[11px] text-slate-500">เป้าหมาย</p>
                  <p className="text-sm font-bold text-slate-800">{healthMetrics.targetCalories}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">กินไปแล้ว</p>
                  <p className="text-sm font-bold text-[#F77F00]">{todayStats.consumedCalories}</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">เผาผลาญ</p>
                  <p className="text-sm font-bold text-emerald-700">+{todayStats.todayBurned}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <MacroBar
                  label="โปรตีน (Protein)"
                  current={todayStats.consumedProtein}
                  target={healthMetrics.targetProtein}
                  color="bg-emerald-600"
                />
                <MacroBar
                  label="คาร์โบไฮเดรต (Carbs)"
                  current={todayStats.consumedCarbs}
                  target={healthMetrics.targetCarbs}
                  color="bg-amber-500"
                />
                <MacroBar
                  label="ไขมัน (Fat)"
                  current={todayStats.consumedFat}
                  target={healthMetrics.targetFat}
                  color="bg-orange-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-600 mb-3">สถิติแคลอรีรายสัปดาห์ (ย้อนหลัง 7 วัน)</p>
            <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
              {[...WEEKLY_CALORIE_HISTORY, { day: 'วันนี้', intake: todayStats.consumedCalories, burned: todayStats.todayBurned }].map(
                (d, idx) => {
                  const heightPct = Math.min(100, Math.round((d.intake / 2500) * 100));
                  const isToday = d.day === 'วันนี้';
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
                      <span className="text-[10px] text-slate-400">{d.intake}</span>
                      <div className="w-full max-w-[32px] bg-[#F4F1EA] rounded-t-xl h-20 flex items-end overflow-hidden">
                        <div
                          style={{ height: `${Math.max(10, heightPct)}%` }}
                          className={`w-full rounded-t-xl transition-all ${
                            isToday ? 'bg-[#F77F00]' : 'bg-[#52B788]'
                          }`}
                        />
                      </div>
                      <span className={`text-[11px] font-medium ${isToday ? 'text-[#F77F00] font-bold' : 'text-slate-600'}`}>
                        {d.day}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="font-bold text-lg text-[#1B4332]">บันทึกการกินวันนี้ ({foodLog.length} รายการ)</h2>
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {['ทั้งหมด', ...mealGroups].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMealTab(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 ${
                  selectedMealTab === m
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-[#FAF8F5] text-slate-600 hover:bg-[#D8F3DC]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {foodLog
            .filter((item) => selectedMealTab === 'ทั้งหมด' || item.meal === selectedMealTab)
            .map((entry) => (
              <div
                key={entry.id}
                className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-100 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#D8F3DC] text-[#1B4332]">
                      {entry.meal}
                    </span>
                    <span className="text-[11px] text-slate-400">{entry.time} น.</span>
                    {entry.price > 0 && (
                      <span className="text-[11px] font-semibold text-[#F77F00]">~{entry.price} ฿</span>
                    )}
                  </div>
                  <h4 className="font-semibold text-sm text-slate-800 mt-1">{entry.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ~{entry.calories} kcal • โปรตีน {entry.protein}g • คาร์บ {entry.carbs}g • ไขมัน {entry.fat}g
                  </p>
                </div>
                <button
                  onClick={() => onRemoveFood(entry.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
        </div>
      </div>

      {showAddFoodModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#1B4332]">บันทึกมื้ออาหารใหม่</h3>
              <button onClick={() => setShowAddFoodModal(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">เลือกด่วนจากฐานข้อมูลอาหารยอดฮิต:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">
                {FOOD_DATABASE.map((dbItem, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      onAddFood(dbItem, dbItem.category);
                      setShowAddFoodModal(false);
                    }}
                    className="text-left p-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#D8F3DC] border border-slate-200 transition"
                  >
                    <p className="text-xs font-semibold text-slate-800 truncate">{dbItem.name}</p>
                    <p className="text-[10px] text-slate-500">
                      ~{dbItem.calories} kcal • โปรตีน {dbItem.protein}g
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCustomFoodSubmit} className="space-y-3 pt-3 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-600">หรือกรอกรายการอาหารด้วยตนเอง:</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="col-span-2">
                  <label className="text-slate-500 block mb-1">ชื่อเมนูอาหาร *</label>
                  <input
                    type="text"
                    required
                    value={customFood.name}
                    onChange={(e) => setCustomFood({ ...customFood, name: e.target.value })}
                    placeholder="เช่น ข้าวไข่เจียวหมูสับ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">มื้ออาหาร</label>
                  <select
                    value={customFood.meal}
                    onChange={(e) => setCustomFood({ ...customFood, meal: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    {mealGroups.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">แคลอรีโดยประมาณ (kcal) *</label>
                  <input
                    type="number"
                    required
                    value={customFood.calories}
                    onChange={(e) => setCustomFood({ ...customFood, calories: e.target.value })}
                    placeholder="450"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">โปรตีน (กรัม)</label>
                  <input
                    type="number"
                    value={customFood.protein}
                    onChange={(e) => setCustomFood({ ...customFood, protein: e.target.value })}
                    placeholder="20"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">คาร์บ (กรัม)</label>
                  <input
                    type="number"
                    value={customFood.carbs}
                    onChange={(e) => setCustomFood({ ...customFood, carbs: e.target.value })}
                    placeholder="50"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">ไขมัน (กรัม)</label>
                  <input
                    type="number"
                    value={customFood.fat}
                    onChange={(e) => setCustomFood({ ...customFood, fat: e.target.value })}
                    placeholder="12"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">ราคา (บาท - ไม่บังคับ)</label>
                  <input
                    type="number"
                    value={customFood.price}
                    onChange={(e) => setCustomFood({ ...customFood, price: e.target.value })}
                    placeholder="50"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#2D6A4F] transition"
              >
                บันทึกรายการอาหาร
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function MacroBar({ label, current, target, color }) {
  const pct = Math.min(100, Math.round((current / Math.max(1, target)) * 100));
  return (
    <div className="space-y-1">
      <div className="flex justify-between">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500">
          <strong>{current}g</strong> / {target}g
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-[#F4F1EA] overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-300 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ============================================================================
// 5. FITNESS TRACKER PAGE
// ============================================================================

function FitnessPage({ workouts, setWorkouts, todayStats, onNavigate, showToast }) {
  const EXERCISE_TYPES = [
    { label: 'เดิน (Walking)', calPerMin: 4 },
    { label: 'วิ่ง (Running)', calPerMin: 9.5 },
    { label: 'ปั่นจักรยาน (Cycling)', calPerMin: 7.5 },
    { label: 'เวทเทรนนิ่ง (Weight Training)', calPerMin: 5.5 },
    { label: 'ว่ายน้ำ (Swimming)', calPerMin: 8.5 },
    { label: 'โยคะ (Yoga)', calPerMin: 3.5 },
    { label: 'อื่นๆ (แบดมินตัน/กีฬา)', calPerMin: 6.5 }
  ];

  const [exerciseType, setExerciseType] = useState(EXERCISE_TYPES[1].label);
  const [duration, setDuration] = useState(30);
  const [dateLabel, setDateLabel] = useState('วันนี้');
  const [note, setNote] = useState('');
  const [customCalories, setCustomCalories] = useState('');
  const [chartRange, setChartRange] = useState('weekly');

  const estimatedCal = useMemo(() => {
    if (customCalories !== '') return Number(customCalories);
    const found = EXERCISE_TYPES.find((e) => e.label === exerciseType);
    return Math.round((found ? found.calPerMin : 5) * duration);
  }, [exerciseType, duration, customCalories]);

  const handleAddWorkout = (e) => {
    e.preventDefault();
    if (duration <= 0) return;
    const newWorkout = {
      id: `wo-${Date.now()}`,
      type: exerciseType,
      duration: Number(duration),
      calories: estimatedCal,
      date: dateLabel,
      note: note.trim() || 'ออกกำลังกายประจำวัน'
    };
    setWorkouts((prev) => [newWorkout, ...prev]);
    setNote('');
    setCustomCalories('');
    showToast(`บันทึกการ${exerciseType} ${duration} นาที (-${estimatedCal} kcal) แล้ว!`);
  };

  const handleDeleteWorkout = (id) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
    showToast('ลบบันทึกการออกกำลังกายแล้ว', 'info');
  };

  const summaryStats = useMemo(() => {
    const totalMins = workouts.reduce((sum, w) => sum + Number(w.duration || 0), 0);
    const totalBurned = workouts.reduce((sum, w) => sum + Number(w.calories || 0), 0);
    return {
      totalMins,
      count: workouts.length,
      totalBurned
    };
  }, [workouts]);

  const weeklyActivityBars = [
    { label: 'จ.', mins: 30 },
    { label: 'อ.', mins: 45 },
    { label: 'พ.', mins: 0 },
    { label: 'พฤ.', mins: 60 },
    { label: 'ศ.', mins: 40 },
    { label: 'ส.', mins: 45 },
    { label: 'วันนี้', mins: todayStats.todayExerciseMins }
  ];

  const monthlyActivityBars = [
    { label: 'สัปดาห์ 1', mins: 160 },
    { label: 'สัปดาห์ 2', mins: 210 },
    { label: 'สัปดาห์ 3', mins: 185 },
    { label: 'สัปดาห์นี้', mins: summaryStats.totalMins }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1B4332]">บันทึกการออกกำลังกาย & กิจกรรม</h1>
        <p className="text-xs sm:text-sm text-slate-500">
          ติดตามการออกกำลังกายรอบสนาม มศว ฟิตเนส หรือกิจกรรมประจำวัน เชื่อมต่อกับแคลอรีเป้าหมายอัตโนมัติ
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs">
          <p className="text-xs text-slate-500">ระยะเวลารวมสัปดาห์นี้</p>
          <p className="text-2xl font-bold text-[#1B4332] mt-1">
            {summaryStats.totalMins} <span className="text-xs font-normal text-slate-400">นาที</span>
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs">
          <p className="text-xs text-slate-500">ความถี่ในการออกกำลังกาย</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">
            {summaryStats.count} <span className="text-xs font-normal text-slate-400">ครั้ง</span>
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs">
          <p className="text-xs text-slate-500">แคลอรีที่เผาผลาญสะสม</p>
          <p className="text-2xl font-bold text-[#F77F00] mt-1">
            {summaryStats.totalBurned} <span className="text-xs font-normal text-slate-400">kcal</span>
          </p>
        </div>
        <div
          onClick={() => onNavigate('health')}
          className="cursor-pointer bg-[#D8F3DC]/60 rounded-2xl p-4 border border-[#52B788]/30 hover:bg-[#D8F3DC] transition"
        >
          <p className="text-xs text-[#1B4332] font-medium">สมดุลแคลอรีสุทธิวันนี้</p>
          <p className="text-lg font-bold text-[#1B4332] mt-1">
            กิน {todayStats.consumedCalories} / เผาผลาญ {todayStats.todayBurned} kcal
          </p>
          <p className="text-[11px] text-emerald-800 mt-0.5 underline">ดูรายละเอียดในหน้าสุขภาพ →</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAddWorkout}
          className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs space-y-4 self-start"
        >
          <h2 className="font-bold text-base text-[#1B4332] flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-[#F77F00]" /> บันทึกกิจกรรมใหม่
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-600 font-medium block mb-1">ประเภทการออกกำลังกาย</label>
              <select
                value={exerciseType}
                onChange={(e) => setExerciseType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
              >
                {EXERCISE_TYPES.map((ex) => (
                  <option key={ex.label} value={ex.label}>
                    {ex.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-600 font-medium block mb-1">ระยะเวลา (นาที)</label>
                <input
                  type="number"
                  min="5"
                  max="300"
                  required
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 font-semibold"
                />
              </div>
              <div>
                <label className="text-slate-600 font-medium block mb-1">วันที่</label>
                <select
                  value={dateLabel}
                  onChange={(e) => setDateLabel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 font-medium"
                >
                  <option value="วันนี้">วันนี้</option>
                  <option value="เมื่อวาน">เมื่อวาน</option>
                  <option value="2 วันที่แล้ว">2 วันที่แล้ว</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-600 font-medium block mb-1">
                แคลอรีที่เผาผลาญโดยประมาณ (แก้ไขได้)
              </label>
              <input
                type="number"
                value={customCalories !== '' ? customCalories : estimatedCal}
                onChange={(e) => setCustomCalories(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-orange-50/60 border border-orange-200 font-bold text-[#F77F00]"
              />
            </div>

            <div>
              <label className="text-slate-600 font-medium block mb-1">บันทึกเพิ่มเติม (สถานที่/ความรู้สึก)</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="เช่น วิ่งรอบสนาม มศว ตอนเย็น 5 รอบ"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold transition shadow-sm"
          >
            + บันทึกการออกกำลังกาย
          </button>
        </form>

        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-[#1B4332]">กราฟสรุปเวลาออกกำลังกาย (นาที)</h2>
              <div className="flex gap-1 bg-[#F4F1EA] p-1 rounded-xl text-xs">
                <button
                  onClick={() => setChartRange('weekly')}
                  className={`px-3 py-1 rounded-lg font-medium ${
                    chartRange === 'weekly' ? 'bg-[#1B4332] text-white' : 'text-slate-600'
                  }`}
                >
                  รายสัปดาห์
                </button>
                <button
                  onClick={() => setChartRange('monthly')}
                  className={`px-3 py-1 rounded-lg font-medium ${
                    chartRange === 'monthly' ? 'bg-[#1B4332] text-white' : 'text-slate-600'
                  }`}
                >
                  รายเดือน
                </button>
              </div>
            </div>

            <div className="flex items-end justify-around gap-3 h-36 pt-4">
              {(chartRange === 'weekly' ? weeklyActivityBars : monthlyActivityBars).map((bar, idx) => {
                const maxVal = chartRange === 'weekly' ? 90 : 250;
                const pct = Math.min(100, Math.round((bar.mins / maxVal) * 100));
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[11px] font-semibold text-slate-600">{bar.mins}น.</span>
                    <div className="w-full max-w-[44px] h-24 bg-[#FAF8F5] rounded-t-xl flex items-end overflow-hidden">
                      <div
                        style={{ height: `${Math.max(8, pct)}%` }}
                        className="w-full bg-gradient-to-t from-[#1B4332] to-[#52B788] rounded-t-xl transition-all duration-500"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-600">{bar.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs space-y-3">
            <h2 className="font-bold text-base text-[#1B4332]">ประวัติการออกกำลังกายล่าสุด</h2>
            <div className="space-y-2.5">
              {workouts.map((wo) => (
                <div
                  key={wo.id}
                  className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-100 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center shrink-0">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-800">{wo.type}</h4>
                        <span className="text-[11px] text-slate-400">• {wo.date}</span>
                      </div>
                      <p className="text-xs text-slate-500">{wo.note}</p>
                      <p className="text-xs font-semibold text-[#F77F00] mt-0.5">
                        {wo.duration} นาที • เผาผลาญ ~{wo.calories} kcal
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteWorkout(wo.id)}
                    className="p-2 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. COMMUNITY PAGE
// ============================================================================

function CommunityPage({ posts, setPosts, profile, showToast }) {
  const COMMUNITY_CATEGORIES = [
    'ทั้งหมด',
    'งบไม่เกิน 50 บาท',
    'งบไม่เกิน 100 บาท',
    'ร้านเด็ดรอบ มศว',
    'อาหารคลีน & สุขภาพ',
    'เมนูโปรตีนสูง',
    'เมนูโปรดเด็ก มศว'
  ];

  const PRESET_PHOTOS = [
    { label: 'อาหารตามสั่ง', url: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?auto=format&fit=crop&w=800&q=80' },
    { label: 'สลัด/คลีน', url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80' },
    { label: 'ก๋วยเตี๋ยว', url: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80' },
    { label: 'เซเว่น/แซนด์วิช', url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80' },
    { label: 'ทำกินเอง', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});

  const [newPost, setNewPost] = useState({
    title: '',
    category: 'งบไม่เกิน 50 บาท',
    restaurantName: '',
    price: 50,
    rating: 5,
    image: PRESET_PHOTOS[0].url,
    content: ''
  });

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    const created = {
      id: `post-${Date.now()}`,
      author: `${profile.name || 'นิสิต มศว'} (${profile.faculty})`,
      avatarColor: 'bg-[#1B4332]',
      category: newPost.category,
      title: newPost.title.trim(),
      restaurantName: newPost.restaurantName.trim() || 'เมนูแนะนำโดยนิสิต มศว',
      price: Number(newPost.price) || 0,
      rating: Number(newPost.rating) || 5,
      image: newPost.image || PRESET_PHOTOS[0].url,
      content: newPost.content.trim(),
      likes: 1,
      liked: true,
      saved: false,
      timestamp: 'เมื่อสักครู่',
      comments: []
    };
    setPosts((prev) => [created, ...prev]);
    setNewPost({
      title: '',
      category: 'งบไม่เกิน 50 บาท',
      restaurantName: '',
      price: 50,
      rating: 5,
      image: PRESET_PHOTOS[0].url,
      content: ''
    });
    setShowCreateModal(false);
    showToast('โพสต์รีวิวของคุณขึ้นฟีดคอมมูนิตี้แล้ว!');
  };

  const handleToggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleAddComment = (postId) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  user: profile.name || 'นิสิต มศว',
                  text: text.trim(),
                  time: 'เมื่อสักครู่'
                }
              ]
            }
          : p
      )
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
    showToast('เพิ่มความคิดเห็นแล้ว');
  };

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'ทั้งหมด') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1B4332]">คอมมูนิตี้เด็ก มศว ชวนกิน</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            พื้นที่แลกเปลี่ยนรีวิวร้านเด็ดรอบประสานมิตร แชร์สูตรทำอาหารเด็กหอ และเมนูประหยัดงบ
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 rounded-2xl bg-[#F77F00] hover:bg-[#e07200] text-white text-sm font-semibold shadow-md flex items-center gap-2 self-start"
        >
          <Plus className="w-4 h-4" /> เขียนรีวิว / แชร์เมนู
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {COMMUNITY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition ${
              selectedCategory === cat
                ? 'bg-[#1B4332] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-[#D8F3DC]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${post.avatarColor} text-white font-bold text-sm flex items-center justify-center`}
                  >
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-slate-800">{post.author}</p>
                    <p className="text-[11px] text-slate-400">{post.timestamp}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#D8F3DC] text-[#1B4332] text-[11px] font-semibold">
                  {post.category}
                </span>
              </div>

              <div className="relative h-56 bg-slate-100">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-xl bg-black/65 backdrop-blur-xs text-white text-xs font-medium">
                    📍 {post.restaurantName}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-[#F77F00] text-white text-xs font-bold shadow">
                    ~{post.price} ฿ • ★ {post.rating}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-2">
                <h3 className="font-bold text-base text-slate-900">{post.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{post.content}</p>
              </div>
            </div>

            <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleToggleLike(post.id)}
                  className={`flex items-center gap-1.5 text-xs font-semibold transition ${
                    post.liked ? 'text-rose-500' : 'text-slate-500 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.liked ? 'fill-rose-500' : ''}`} />
                  <span>ถูกใจ ({post.likes})</span>
                </button>
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <MessageCircle className="w-4 h-4" />
                  <span>ความคิดเห็น ({post.comments.length})</span>
                </span>
              </div>

              {post.comments.length > 0 && (
                <div className="space-y-1.5 bg-[#FAF8F5] p-3 rounded-2xl max-h-32 overflow-y-auto">
                  {post.comments.map((c) => (
                    <div key={c.id} className="text-xs">
                      <span className="font-bold text-[#1B4332]">{c.user}: </span>
                      <span className="text-slate-700">{c.text}</span>
                      <span className="text-[10px] text-slate-400 ml-1.5">({c.time})</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentInputs[post.id] || ''}
                  onChange={(e) =>
                    setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddComment(post.id);
                  }}
                  placeholder="แสดงความคิดเห็น..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-slate-200 text-xs focus:outline-none focus:border-[#1B4332]"
                />
                <button
                  onClick={() => handleAddComment(post.id)}
                  className="px-3.5 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#2D6A4F] transition"
                >
                  ส่ง
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#1B4332]">แชร์รีวิวร้านเด็ด / เมนูประหยัด</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-600 font-semibold block mb-1">หัวข้อโพสต์ *</label>
                <input
                  type="text"
                  required
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  placeholder="เช่น ชี้เป้าข้าวหมูทอด 45 บาท ซอยสุขุมวิท 23!"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">หมวดหมู่</label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200"
                  >
                    {COMMUNITY_CATEGORIES.filter((c) => c !== 'ทั้งหมด').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">ราคาโดยประมาณ (บาท)</label>
                  <input
                    type="number"
                    value={newPost.price}
                    onChange={(e) => setNewPost({ ...newPost, price: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">ชื่อร้าน / แหล่งซื้อ</label>
                  <input
                    type="text"
                    value={newPost.restaurantName}
                    onChange={(e) => setNewPost({ ...newPost, restaurantName: e.target.value })}
                    placeholder="เช่น ตลาดนัด มศว"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-slate-600 font-semibold block mb-1">คะแนนความอร่อย (1-5)</label>
                  <select
                    value={newPost.rating}
                    onChange={(e) => setNewPost({ ...newPost, rating: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="5">5 ดาว - อร่อยคุ้มมาก</option>
                    <option value="4.5">4.5 ดาว - ดีมาก</option>
                    <option value="4">4 ดาว - อร่อย</option>
                    <option value="3">3 ดาว - พอใช้ได้</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 font-semibold block mb-1">เลือกรูปภาพประกอบ</label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {PRESET_PHOTOS.map((p) => (
                    <button
                      type="button"
                      key={p.label}
                      onClick={() => setNewPost({ ...newPost, image: p.url })}
                      className={`shrink-0 rounded-xl overflow-hidden border-2 transition ${
                        newPost.image === p.url ? 'border-[#F77F00]' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={p.url} alt={p.label} className="w-16 h-12 object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-600 font-semibold block mb-1">รายละเอียดรีวิว / สูตรอาหาร *</label>
                <textarea
                  rows="3"
                  required
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="เล่าความประทับใจ รสชาติ ปริมาณ หรือวิธีทำ..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#2D6A4F] transition"
              >
                โพสต์ลงคอมมูนิตี้
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. PROFILE PAGE
// ============================================================================

function ProfilePage({
  profile,
  setProfile,
  healthMetrics,
  restaurants,
  savedRestaurantIds,
  onToggleSaveRestaurant,
  onSelectRestaurant,
  savedBudgetMeals,
  onToggleSaveBudgetMeal,
  onAddFoodToLog,
  foodLog,
  workouts,
  onResetDemoData,
  onReopenOnboarding,
  showToast
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profile);
  const [newTag, setNewTag] = useState('');

  const savedRestaurantsList = useMemo(
    () => restaurants.filter((r) => savedRestaurantIds.includes(r.id)),
    [restaurants, savedRestaurantIds]
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(editForm);
    setIsEditing(false);
    showToast('บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว!');
  };

  const addPreferenceTag = () => {
    if (!newTag.trim()) return;
    if (!editForm.preferences.includes(newTag.trim())) {
      setEditForm({ ...editForm, preferences: [...editForm.preferences, newTag.trim()] });
    }
    setNewTag('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#1B4332] to-[#52B788] text-white text-2xl font-bold flex items-center justify-center shadow-md shrink-0">
              {(profile.name || 'S').charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{profile.name || 'นิสิต มศว'}</h1>
                <span className="px-3 py-0.5 rounded-full bg-[#D8F3DC] text-[#1B4332] text-xs font-semibold">
                  นิสิต มศว ประสานมิตร
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#2D6A4F]">{profile.faculty}</p>
              <p className="text-xs text-slate-500 max-w-xl">{profile.bio}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {profile.preferences.map((pref) => (
                  <span
                    key={pref}
                    className="px-2.5 py-0.5 rounded-lg bg-[#FAF8F5] border border-slate-200 text-[11px] font-medium text-slate-600"
                  >
                    #{pref}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 self-start">
            <button
              onClick={() => {
                setEditForm(profile);
                setIsEditing(!isEditing);
              }}
              className="px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#2D6A4F] transition flex items-center gap-1.5"
            >
              <Edit3 className="w-4 h-4" /> {isEditing ? 'ยกเลิกการแก้ไข' : 'แก้ไขโปรไฟล์'}
            </button>
            <button
              onClick={onReopenOnboarding}
              className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition flex items-center gap-1.5"
            >
              <UserCheck className="w-4 h-4 text-[#2D6A4F]" /> เปิดหน้ากรอกข้อมูลเริ่มต้น
            </button>
            <button
              onClick={onResetDemoData}
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> รีเซ็ตข้อมูลตัวอย่าง
            </button>
          </div>
        </div>

        {isEditing && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"
          >
            <div>
              <label className="text-slate-600 font-semibold block mb-1">ชื่อ-นามสกุล (ชื่อเล่น)</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">คณะ / สาขา</label>
              <input
                type="text"
                value={editForm.faculty}
                onChange={(e) => setEditForm({ ...editForm, faculty: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">งบประมาณอาหารต่อวัน (บาท)</label>
              <input
                type="number"
                value={editForm.dailyBudget}
                onChange={(e) => setEditForm({ ...editForm, dailyBudget: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-[#F77F00]"
              />
            </div>
            <div>
              <label className="text-slate-600 font-semibold block mb-1">เพิ่มความชอบด้านอาหาร</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="เช่น ไม่กินเผ็ด, เน้นผัก"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200"
                />
                <button
                  type="button"
                  onClick={addPreferenceTag}
                  className="px-3 py-2 rounded-xl bg-[#D8F3DC] text-[#1B4332] font-semibold"
                >
                  เพิ่ม
                </button>
              </div>
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#F77F00] text-white font-semibold hover:bg-[#e07200] transition"
              >
                บันทึกการเปลี่ยนแปลง
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-xs text-slate-500">งบอาหารต่อวัน</p>
          <p className="text-xl font-bold text-[#F77F00] mt-1">{profile.dailyBudget} บาท</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-xs text-slate-500">BMI ปัจจุบัน</p>
          <p className="text-xl font-bold text-[#1B4332] mt-1">{healthMetrics.bmi}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-xs text-slate-500">เป้าหมายแคลอรี</p>
          <p className="text-xl font-bold text-slate-800 mt-1">{healthMetrics.targetCalories} kcal</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-xs text-slate-500">น้ำหนัก / ส่วนสูง</p>
          <p className="text-xl font-bold text-slate-800 mt-1">
            {profile.weight} กก. / {profile.height} ซม.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-4">
          <h2 className="font-bold text-base text-[#1B4332]">
            ร้านอาหารที่บันทึกไว้ ({savedRestaurantsList.length})
          </h2>
          {savedRestaurantsList.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">ยังไม่มีร้านอาหารที่บันทึกไว้</p>
          ) : (
            <div className="space-y-3">
              {savedRestaurantsList.map((rest) => (
                <div
                  key={rest.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] border border-slate-100"
                >
                  <div
                    onClick={() => onSelectRestaurant(rest)}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <img src={rest.image} alt={rest.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-800 hover:text-[#1B4332]">{rest.name}</h4>
                      <p className="text-xs text-slate-500">
                        {rest.category} • ~{rest.avgPrice} ฿
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onToggleSaveRestaurant(rest.id)}
                    className="p-2 text-[#F77F00] hover:bg-orange-50 rounded-xl"
                  >
                    <Bookmark className="w-4 h-4 fill-[#F77F00]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-4">
          <h2 className="font-bold text-base text-[#1B4332]">
            เมนูประหยัดงบที่บันทึกไว้ ({savedBudgetMeals.length})
          </h2>
          {savedBudgetMeals.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">ยังไม่มีเมนูประหยัดที่บันทึกไว้</p>
          ) : (
            <div className="space-y-3">
              {savedBudgetMeals.map((meal) => (
                <div
                  key={meal.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] border border-slate-100 gap-2"
                >
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">{meal.name}</h4>
                    <p className="text-xs text-slate-500">
                      ~{meal.price} ฿ • ~{meal.calories} kcal • โปรตีน {meal.protein}g
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => onAddFoodToLog(meal)}
                      className="px-3 py-1.5 rounded-xl bg-[#1B4332] text-white text-xs font-medium"
                    >
                      + บันทึกกิน
                    </button>
                    <button
                      onClick={() => onToggleSaveBudgetMeal(meal)}
                      className="p-1.5 text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold text-sm text-[#1B4332] mb-3">ประวัติการกินล่าสุด ({foodLog.length})</h3>
          <div className="space-y-2 text-xs">
            {foodLog.slice(0, 4).map((f) => (
              <div key={f.id} className="flex justify-between p-2.5 rounded-xl bg-[#FAF8F5]">
                <span className="font-medium text-slate-700 truncate pr-2">{f.name}</span>
                <span className="text-[#F77F00] font-semibold shrink-0">{f.calories} kcal</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-sm text-[#1B4332] mb-3">
            ประวัติการออกกำลังกายล่าสุด ({workouts.length})
          </h3>
          <div className="space-y-2 text-xs">
            {workouts.slice(0, 4).map((w) => (
              <div key={w.id} className="flex justify-between p-2.5 rounded-xl bg-[#FAF8F5]">
                <span className="font-medium text-slate-700">
                  {w.type} ({w.duration} นาที)
                </span>
                <span className="text-emerald-700 font-semibold shrink-0">-{w.calories} kcal</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}