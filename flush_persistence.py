from pathlib import Path
p=Path('dist/storage.js');s=p.read_text(encoding='utf-8').replace("queue=queue.catch(()=>{}).then(()=>send(value)).then(()=>{diskError=false;},()=>{diskError=true;}).finally(()=>{pending--;paint();});", "const job=send(value).then(()=>{diskError=false;},()=>{diskError=true;}).finally(()=>{pending--;paint();});queue=Promise.allSettled([queue,job]).then(()=>{});")
p.write_text(s,encoding='utf-8')
