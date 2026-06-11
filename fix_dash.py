import os
import glob

dir_path = r"c:\Users\saisr\Downloads\wellnez\Download-Version"
html_files = glob.glob(os.path.join(dir_path, "*.html"))

for file_path in html_files:
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
    
    if 'â€“' in content:
        content = content.replace('â€“', '-')
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Fixed {os.path.basename(file_path)}")
