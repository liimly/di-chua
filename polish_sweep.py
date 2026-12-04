from pathlib import Path
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace('hall.visible=inside;grounds.visible=!inside;warm.visible=inside;',"hall.visible=inside;grounds.visible=!inside;warm.visible=inside;gate.visible=scene.area!=='yard'&&!scene.sweeping;guide.visible=gate.visible;")
p.write_text(s,encoding='utf-8')
p=Path('tests/journey.test.cjs');s=p.read_text(encoding='utf-8').replace("h.advance(1);assert.equal(h.ids.get('sweep-count').textContent,`${count} / 12 chiếc lá`)","h.advance(17);assert.equal(h.ids.get('sweep-count').textContent,`${count} / 12 chiếc lá`)");p.write_text(s,encoding='utf-8')
