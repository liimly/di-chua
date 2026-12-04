from pathlib import Path
p=Path('dist/world3d.js');s=p.read_text(encoding='utf-8').replace("(!scene.area||(scene.area==='bell'&&!scene.bellReady))","!scene.area");p.write_text(s,encoding='utf-8')
p=Path('dist/app.js');s=p.read_text(encoding='utf-8').replace("function sidebar(value,remember=true,cancelActivity=true){sidebarOpen=value;if(modalOpen&&cancelActivity)closeModal();", "function sidebar(value,remember=true,cancelActivity=true){if(modalOpen&&cancelActivity)closeModal();sidebarOpen=value;");p.write_text(s,encoding='utf-8')
