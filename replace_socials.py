import os
import glob
import re

dir_path = r"c:\Users\saisr\Downloads\wellnez\Download-Version"
html_files = glob.glob(os.path.join(dir_path, "*.html"))

social4_pattern = re.compile(
    r'(<div class="social-style4">\s*<span class="social-title">Follow Us:</span>).*?(</div>)',
    re.DOTALL
)

social4_replacement = r'''\1
                            <a href="https://www.facebook.com/ZenBloomHairBeautySpa" target="_blank"><i class="fab fa-facebook-f"></i></a>
                            <a href="https://www.instagram.com/zenbloom_hair_beauty_spa/" target="_blank"><i class="fab fa-instagram"></i></a>
                            <a href="https://wa.me/919914314318" target="_blank"><i class="fab fa-whatsapp"></i></a>
                        \2'''

social3_pattern = re.compile(
    r'(<div class="social-style3">).*?(</div>)',
    re.DOTALL
)

social3_replacement = r'''\1
                                        <a href="https://www.facebook.com/ZenBloomHairBeautySpa" target="_blank"><i class="fab fa-facebook-f"></i></a>
                                        <a href="https://www.instagram.com/zenbloom_hair_beauty_spa/" target="_blank"><i class="fab fa-instagram"></i></a>
                                        <a href="https://wa.me/919914314318" target="_blank"><i class="fab fa-whatsapp"></i></a>
                                    \2'''


for file_path in html_files:
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()
    
    original_content = content
    content = social4_pattern.sub(social4_replacement, content)
    content = social3_pattern.sub(social3_replacement, content)
    
    if content != original_content:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {os.path.basename(file_path)}")
