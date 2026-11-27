// 월간 리포트 A안 (2026-11-27): 한 줄 요약, 큰 숫자, 데일리 지도(기록 있는 구역만, 횟수 칸 없음), 교체 날짜별 2열, 이슈 표
// 사용: node tools/patch-reportA.js src/app.html
const fs = require("fs"); const F = process.argv[2]; let s = fs.readFileSync(F, "utf8");
const cut = (a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error("miss " + a.slice(0, 40)); return [i, j]; };

let [i, j] = cut("function dMapHTML(month){", "\nfunction reportView(){");
s = s.slice(0, i) + fs.readFileSync(__dirname+"/reportA-dmap.txt","utf8") + s.slice(j);

[i, j] = cut('  $("#report").innerHTML = `\n    <header class="r-head">', "\nlet soloWant = null;");
s = s.slice(0, i) + fs.readFileSync(__dirname+"/reportA-view.txt","utf8") + s.slice(j);

const css = `/* 월간 리포트 A안 (11-27): 글자 크게, 한 줄 요약, 교체 날짜별 2열, 이슈 표 */
.report{padding:36px 40px;gap:34px}
.r-eye{font-size:13px}
.r-head h2{font-size:34px;font-weight:900;letter-spacing:-1px}
.r-by{font-size:13px}
.r-lead-sum{margin:0;font-size:16.5px;line-height:1.75;color:var(--ink-2);text-wrap:pretty}
.r-lead-sum b{color:var(--ink);font-weight:800}
.r-lead-sum mark{white-space:nowrap;background:color-mix(in srgb,var(--accent) 55%,transparent);color:var(--ink);padding:0 3px;border-radius:3px;font-weight:800}
.r-kpi{gap:10px;border:0;border-radius:0;overflow:visible}
.r-kpi>div{background:var(--panel-2);border-radius:16px;padding:16px 18px;gap:4px}
.r-kpi>div+div{border-left:0}
.r-kpi dt{font-size:14px;font-weight:700;color:var(--ink-2)}
.r-kpi dd{font-size:34px;font-weight:900;letter-spacing:-1px;line-height:1.1}
.r-kpi dd small{font-size:16px;font-weight:700;color:var(--ink-3);margin-left:3px}
.r-kpi span{font-size:13px;color:var(--ink-3)}
.r-sh{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.r-sh h3{margin:0;font-size:21px;font-weight:900;letter-spacing:-.5px}
.r-cnt{font-size:15px;font-weight:800;color:var(--accent-text)}
.r-sh p{flex-basis:100%;margin:0;font-size:14px;color:var(--ink-2)}
.r-empty{font-size:15px;background:var(--panel-2);border-radius:14px;padding:16px 18px}
.r-foot{font-size:12.5px}
.dm{border-spacing:4px;min-width:680px}
.dm thead th:first-child{width:118px}
.dm th{font-size:12px}
.dm th.dm-z{font-size:14px;line-height:1.25}
.dm th.dm-z small{display:block;font-size:11.5px;color:var(--ink-3);font-weight:700}
.dm td{height:34px;border-radius:7px;font-size:13px}
.dm td.l2,.dm-leg i.l2{background:color-mix(in srgb,var(--accent) 45%,var(--panel));color:var(--accent-ink)}
.dm td.l4,.dm-leg i.l4{background:var(--accent);color:var(--accent-ink)}
.dm .dm-gap{width:6px;background:transparent}
.dm-leg{font-size:13px;gap:6px 16px}
.dm-leg i{width:14px;height:14px;border-radius:4px}
.dm-fold{margin:0;font-size:13px;color:var(--ink-3)}
.r-dg{display:flex;flex-direction:column;gap:12px}
.r-dg-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;font-size:16px;font-weight:900;padding-bottom:8px;border-bottom:1px solid var(--line)}
.r-dg-h small{font-size:13px;font-weight:700;color:var(--ink-3)}
.r-sw-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.r-sw{background:var(--panel-2);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}
.r-sw .pair{border-radius:12px}
.r-sw-t{font-size:17px;font-weight:900;letter-spacing:-.3px;line-height:1.35}
.r-tags{display:flex;flex-wrap:wrap;gap:6px}
.r-tag{font-size:12.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--panel);color:var(--ink-2)}
.r-tag.chg{background:color-mix(in srgb,var(--accent) 55%,var(--panel));color:var(--accent-ink)}
.r-sw-n{margin:0;font-size:14px;line-height:1.55;color:var(--ink-2)}
.r-tbl-wrap{overflow-x:auto}
.r-tbl{width:100%;border-collapse:collapse;min-width:560px}
.r-tbl th{font-size:13px;color:var(--ink-3);font-weight:700;text-align:left;padding:8px 10px;border-bottom:1px solid var(--line)}
.r-tbl td{font-size:14.5px;padding:10px;border-bottom:1px solid var(--line-soft);vertical-align:middle}
.r-tbl b{font-weight:800}
.r-tbl .r-sub{display:block;font-size:13px;color:var(--ink-3);margin-top:2px}
.r-tbl .r-nw{white-space:nowrap;color:var(--ink-2)}
.r-tbl .st{font-size:12.5px}
@media (max-width:860px){ .r-kpi>div:nth-child(n+3){border-top:0} }
@media (max-width:640px){ .report{padding:22px 16px;gap:28px} .r-head h2{font-size:26px} .r-sw-grid{grid-template-columns:minmax(0,1fr)} .r-kpi dd{font-size:28px} }
`;
const anchor = "/* 월간 리포트 단독 링크 (#report/YYYY-MM) */";
if (!s.includes(anchor)) throw new Error("css anchor");
s = s.replace(anchor, css + anchor);
const rp = (a, b) => { if (!s.includes(a)) throw new Error("miss " + a.slice(0, 50)); s = s.replace(a, b); };
rp(".r-kpi>div{border-top:0!important}.r-kpi>div+div{border-left:1px solid var(--line-soft)!important}", ".r-kpi>div{border-top:0!important}.r-kpi>div+div{border-left:0!important}");
rp(".r-item,.rm-row,.r-kpi,.cs tr,.dm-kpi,.dm-wrap{break-inside:avoid}", ".r-item,.rm-row,.r-kpi,.cs tr,.dm-kpi,.dm-wrap,.r-sw,.r-tbl tr{break-inside:avoid}");
fs.writeFileSync(F, s); console.log("patched");
