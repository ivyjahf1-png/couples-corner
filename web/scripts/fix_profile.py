import re
with open('c:\\Users\\HomePC\\Documents\\couples-corner\\web\\components\\profile\\ProfileScreen.tsx', 'r', encoding='utf-8') as f:
    content = f.read()
# Replace escaped quotes with normal quotes in JSX className attributes
content = content.replace('\\"', '"')
with open('c:\\Users\\HomePC\\Documents\\couples-corner\\web\\components\\profile\\ProfileScreen.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Done')