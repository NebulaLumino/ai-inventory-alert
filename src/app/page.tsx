"use client"; import { useState } from "react";
const UNITS = ["units", "pairs", "boxes", "kg", "lbs", "liters"];
function renderMarkdown(text: string) { return text.split("\n").map((line, i) => { const t = line.trim(); if (t.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{t.replace("## ","")}</h2>; if (t.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-orange-300 mt-4 mb-2">{t.replace("### ","")}</h3>; if (t.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{t.replace("- ","")}</li>; if (/^\d+\.\s/.test(t)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{t.replace(/^\d+\.\s/,"")}</li>; if (t === "") return <div key={i} className="h-2" />; return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{t}</p>; }); }
export default function Home() {
  const [productName, setProductName] = useState(""); const [sku, setSku] = useState("");
  const [currentStock, setCurrentStock] = useState(""); const [reorderPoint, setReorderPoint] = useState("");
  const [leadTimeDays, setLeadTimeDays] = useState("7"); const [safetyStock, setSafetyStock] = useState("");
  const [avgDailySales, setAvgDailySales] = useState(""); const [supplierName, setSupplierName] = useState("");
  const [result, setResult] = useState(""); const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); const [done, setDone] = useState(false);
  const generate = async () => { if (!productName.trim()) { setError("Please enter product name."); return; } setLoading(true); setError(""); setResult(""); setDone(false); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sku, productName, currentStock, reorderPoint, leadTimeDays, safetyStock, avgDailySales, supplierName }) }); const data = await res.json(); if (!res.ok) { setError(data.error || "Generation failed."); return; } setResult(data.result); setDone(true); } catch { setError("Failed to connect."); } finally { setLoading(false); } };
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur"><div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3"><span className="text-3xl">📊</span><div><h1 className="text-xl font-bold text-white">AI Inventory Alert Generator</h1><p className="text-xs text-slate-400">Reorder triggers · Stock alerts · DeepSeek</p></div></div></header>
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center"><h2 className="text-3xl font-extrabold text-white">Never Run Out of Stock 📊</h2><p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Enter product details → get reorder alerts, stockout risk analysis, and supplier communication templates.</p></div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">📦 Product Name *</label><input value={productName} onChange={(e)=>setProductName(e.target.value)} placeholder="e.g. Wireless Earbuds Pro" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">🏷️ SKU</label><input value={sku} onChange={(e)=>setSku(e.target.value)} placeholder="e.g. WEP-001" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">📈 Current Stock</label><input type="number" value={currentStock} onChange={(e)=>setCurrentStock(e.target.value)} placeholder="e.g. 50" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">⚠️ Reorder Point</label><input type="number" value={reorderPoint} onChange={(e)=>setReorderPoint(e.target.value)} placeholder="Auto-calc if blank" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">⏱️ Lead Time (days)</label><input type="number" value={leadTimeDays} onChange={(e)=>setLeadTimeDays(e.target.value)} placeholder="e.g. 7" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">🛡️ Safety Stock</label><input type="number" value={safetyStock} onChange={(e)=>setSafetyStock(e.target.value)} placeholder="e.g. 20" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">📉 Avg Daily Sales</label><input type="number" value={avgDailySales} onChange={(e)=>setAvgDailySales(e.target.value)} placeholder="e.g. 5" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
          </div>
          <div><label className="text-white font-semibold text-sm block mb-2">🏭 Supplier Name</label><input value={supplierName} onChange={(e)=>setSupplierName(e.target.value)} placeholder="e.g. Shenzhen Electronics Co." className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"/></div>
          <button onClick={generate} disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">{loading ? <><span className="animate-spin text-xl">⚙️</span> Generating alerts...</> : <><span>📊</span> Generate Inventory Alerts</>}</button>
        </div>
        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}
        {done && result && (<div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"><div className="flex items-center justify-between px-5 py-4 bg-orange-500/10 border-b border-orange-500/20"><div className="flex items-center gap-3"><span className="text-2xl">📊</span><p className="text-orange-300 font-bold text-sm">Inventory Alert Analysis</p></div><button onClick={()=>navigator.clipboard?.writeText(result)} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">📋 Copy</button></div><div className="px-6 py-5">{renderMarkdown(result)}</div></div>)}
        <p className="text-center text-xs text-slate-600">AI Inventory Alert Generator · {new Date().getFullYear()} · DeepSeek</p>
      </div>
    </main>
  );
}
