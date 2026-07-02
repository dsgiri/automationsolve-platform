import os

def update_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    new_root = """:root{
  --panel-bg:#050505;
  --panel-bg-2:#0a0a0a;
  --panel-inset:#000000;
  --hairline:#262626;
  --text-hi:#ffffff;
  --text-mid:#a3a3a3;
  --text-dim:#737373;
  --amber:#f97316;
  --amber-dim:#9a3412;
  --green:#22c55e;
  --green-dim:#14532d;
  --warn:#eab308;
  --warn-dim:#713f12;
  --fault:#ef4444;
  --fault-dim:#7f1d1d;
  --radius:0px;
}"""

    # We need to replace the entire :root block.
    # It starts with :root{ and ends with }
    import re
    
    # regex for :root block
    pattern = re.compile(r':root\s*\{[^}]*\}', re.MULTILINE)
    
    content = pattern.sub(new_root, content)
    
    # Also replace border-radius:6px; with border-radius:0;
    content = content.replace("border-radius:6px;", "border-radius:0;")
    content = content.replace("border-radius:3px;", "border-radius:0;")
    content = content.replace("border-radius:2px;", "border-radius:0;")
    
    with open(filepath, 'w') as f:
        f.write(content)

update_file('public/fault-detection/index.html')
update_file('public/sensor-range-checker/index.html')
