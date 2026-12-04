from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import shutil
p=Path(__file__).resolve().parent
files=[p/n for n in ['package_release.py','Choi-ngay.cmd','README.md','KIEM-THU.md','BAN-CAP-NHAT-2.0.md','BAN-CAP-NHAT-2.1.md','BAN-CAP-NHAT-2.2.md','BAN-CAP-NHAT-2.3.md','BAN-CAP-NHAT-2.4.md','package.json','server.cjs','launch.cjs','auth.cjs','BAN-CAP-NHAT-2.5.md','BAN-CAP-NHAT-2.5.2.md','BAN-CAP-NHAT-2.5.3.md','BAN-CAP-NHAT-3.0.md','BAN-CAP-NHAT-3.1.md','SAN-RONG.md','CHINH-DIEN-MOI.md','CANH-SAC-MUA-THU.md','storage-health.cjs','SUA-LOI-DANG-NHAP.md','CHINH-DIEN-TRAI-NGHIEM.md','NHIEU-TAI-KHOAN.md','NHAN-VAT-CUNG-SAN.md','CHINH-DIEN-KHUON-VIEN-LON.md','VUON-SEN-DANG-HOA.md','CANH-SAC-NGAY-DEM.md','KHUON-VIEN-MO-RONG.md','THIEN-VA-NHAT-KY.md','THOI-GIAN-THUC.md','THOI-TIET.md','DONG-HANH-SINH-HOAT.md','DONG-HANH-CHINH-DIEN.md','DEN-LONG-LOI-CHUC.md','GOC-TRA-NGHI-CHAN.md']]
for folder in ['dist','tests','qa/v2.0','qa/v2.1','qa/v2.2','qa/v2.3','qa/v2.4','qa/v2.5','qa/v2.5.2','qa/v2.5.3','qa/v3.0','qa/lotus','qa/courtyard-wide','qa/temple-design','qa/gate-edge','qa/autumn','qa/pond-wide','qa/hall-atmosphere','qa/multi-account','qa/companions','qa/temple-exterior-large','qa/lotus-journey','qa/daylight','qa/grounds-expanded','qa/meditation-journal','qa/realtime','qa/weather','qa/companion-life','qa/hall-companions','qa/companion-rituals','qa/wish-lanterns','qa/lantern-hanging','qa/tea']:
    files.extend(f for f in (p/folder).rglob('*') if f.is_file())
files=[f for f in files if f.name not in ['gameplay-bow.jpg','mobile-prostrate.jpg','mobile-landscape.jpg']]
dest=p.parent/'di-chua-online-v3.1.0.zip'
with ZipFile(dest,'w',ZIP_DEFLATED) as z:
    for f in files:z.write(f,'di-chua-online/'+f.relative_to(p).as_posix())
with ZipFile(dest) as z:
    assert z.testzip() is None
    assert not any('accounts.json' in n or 'save.json' in n or 'qa-auth-data' in n or 'qa-local-save' in n for n in z.namelist())
    assert all(not name.startswith('di-chua-online/di-chua-online/') for name in z.namelist())
    for name in ['dist/index.html','dist/world3d.js','dist/poses.js','dist/vendor/THREE-LICENSE.txt','BAN-CAP-NHAT-2.0.md','qa/v2.0/index.html','qa/v2.0/incense-insert.jpg','qa/v2.0/flowers-place.jpg','qa/v2.1/sweep-complete.jpg','qa/v2.1/index.html','qa/v2.2/bell-contact.jpg','qa/v2.2/index.html','qa/v2.3/courtyard-after-bell.jpg','qa/v2.3/courtyard-mobile.jpg','qa/v2.3/next-area.jpg','qa/v2.3/index.html','dist/storage.js','dist/boot.js','launch.cjs','BAN-CAP-NHAT-2.4.md','auth.cjs','dist/auth-ui.js','BAN-CAP-NHAT-2.5.md','dist/account-rules.js','BAN-CAP-NHAT-2.5.2.md','BAN-CAP-NHAT-2.5.3.md','BAN-CAP-NHAT-3.0.md']:
        assert 'di-chua-online/'+name in z.namelist()
shutil.copyfile(dest,p.parent/'di-chua-online.zip')
shutil.copyfile(dest,p.parent/'di-chua-online-src.zip')
print(f'{dest.name}: {len(files)} files, {dest.stat().st_size:,} bytes; CRC verified.')
