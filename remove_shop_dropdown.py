import glob
import re

html_files = glob.glob(r'd:\DUMP WEB\FLOWER POT\*.html')

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to replace the Shop link with its dropdown
    # The pattern should match <li class="nav-item"> ... <a href="shop.html" ... </a> ... <div class="dropdown-menu"> ... </div> ... </li>
    
    # Let's use a simpler string replacement since the HTML is nicely formatted.
    # We will use re.sub with DOTALL to match the whole block.
    
    pattern = re.compile(
        r'<li class="nav-item">\s*<a href="shop\.html" class="nav-link( active)?">Shop</a>\s*<div class="dropdown-menu">.*?</div>\s*</li>',
        re.IGNORECASE | re.DOTALL
    )
    
    replacement = r'<li class="nav-item"><a href="shop.html" class="nav-link\1">Shop</a></li>'
    
    new_content = pattern.sub(replacement, content)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
