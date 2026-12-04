from pathlib import Path
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace('camGoal.set(portrait?1.0:0,portrait?7:4.6,portrait?2:0.7)','camGoal.set(portrait?-10.8:-11.2,portrait?6:4.3,portrait?3:-.6)');p.write_text(s,encoding='utf-8')
