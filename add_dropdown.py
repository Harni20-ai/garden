import glob
import re
import sys

html_files = glob.glob(r'd:\DUMP WEB\FLOWER POT\*.html')
for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to replace the Home link with a dropdown on every page.
    # We find:
    # <li class="nav-item"><a href="index.html" class="nav-link active">Home</a></li>
    # or
    # <li class="nav-item"><a href="index.html" class="nav-link">Home</a></li>
    # (could have spaces or newlines)
    
    pattern = re.compile(r'(<li class="nav-item">\s*<a href="index\.html" class="nav-link(?: active)?">Home</a>)\s*</li>', re.IGNORECASE)
    
    replacement = r'''\1
            <div class="dropdown-menu">
              <a href="index.html" class="dropdown-item">Home 1</a>
              <a href="index2.html" class="dropdown-item">Home 2</a>
            </div>
          </li>'''
          
    new_content = pattern.sub(replacement, content)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
