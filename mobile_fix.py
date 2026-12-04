from pathlib import Path
p=Path(__file__).parent
f=p/'dist/app.js';s=f.read_text(encoding='utf-8').replace("value?'☰ Đóng menu':'☰ Menu'","'☰ Menu'").replace("sidebarOpen?'☰ Đóng menu':'☰ Menu'","'☰ Menu'")
f.write_text(s,encoding='utf-8')
f=p/'dist/style.css';s=f.read_text(encoding='utf-8');s+='\n@media(max-width:760px){#sidebar-shade{left:min(310px,86vw)}#scene-toolbar{flex-wrap:nowrap}#scene-title{min-width:0;font-size:13px}#scene-toolbar button{flex-shrink:0;padding:8px 6px}#scene-toolbar #back-grounds{font-size:9px}body.immersive .journey-heading{display:flex!important}}\n';f.write_text(s,encoding='utf-8')
