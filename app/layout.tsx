import "./google-name.css";
import "./globals.css";
const originalMetadata: import("next").Metadata = { "title": "琉球ダイニング 桃香（TOUKA）｜沖縄・恩納村", "description": "恩納村の海を望むダイニングで、あぐー豚と黒毛和牛のしゃぶしゃぶ、トマトすき焼きを。沖縄の食材を取り入れたコースと、旅の夕食をゆっくり楽しむ空間です。", "alternates": {"canonical": "https://touka-eight.vercel.app/"}, "openGraph": {"title": "琉球ダイニング 桃香（TOUKA）｜沖縄・恩納村", "description": "恩納村の海を望むダイニングで、あぐー豚と黒毛和牛のしゃぶしゃぶ、トマトすき焼きを。沖縄の食材を取り入れたコースと、旅の夕食をゆっくり楽しむ空間です。", "url": "https://touka-eight.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://touka-eight.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "琉球ダイニング 桃香（TOUKA）｜沖縄・恩納村", "description": "恩納村の海を望むダイニングで、あぐー豚と黒毛和牛のしゃぶしゃぶ、トマトすき焼きを。沖縄の食材を取り入れたコースと、旅の夕食をゆっくり楽しむ空間です。"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"琉球ダイニング 桃香", openGraph:{...originalMetadata.openGraph,title:"琉球ダイニング 桃香"},twitter:{...originalMetadata.twitter,title:"琉球ダイニング 桃香"}};
