from pathlib import Path
import re
import shutil

root = Path(".")
static = root / "static"
css_dir = static / "css"
js_dir = static / "js"
img_dir = static / "img"

for directory in (css_dir, js_dir, img_dir):
    directory.mkdir(parents=True, exist_ok=True)

def minify_css(source):
    source = re.sub(r"/\*.*?\*/", "", source, flags=re.S)
    source = re.sub(r"\s+", " ", source)
    source = re.sub(r"\s*([{}:;,>])\s*", r"\1", source)
    source = source.replace(";}", "}")
    return source.strip()

style_source = (root / "style" / "style.css").read_text(encoding="utf-8")
theme_source = (root / "style" / "advanced-css.css").read_text(encoding="utf-8")

style_min = minify_css(style_source)
theme_min = minify_css(theme_source)

(css_dir / "b8.min.css").write_text(style_min, encoding="utf-8")
(css_dir / "theme.min.css").write_text(theme_min, encoding="utf-8")
(css_dir / "pr4-plugins.min.css").write_text(
    '@media(prefers-reduced-motion:reduce){[data-aos]{opacity:1!important;transform:none!important;transition:none!important}}',
    encoding="utf-8"
)

for js_file in (root / "js").glob("*.js"):
    shutil.copy2(js_file, js_dir / js_file.name)

for html_file in root.glob("*.html"):
    source = html_file.read_text(encoding="utf-8")
    source = source.replace('href="style/style.css"', 'href="static/css/b8.min.css"')
    source = source.replace('href="style/advanced-css.css"', 'href="static/css/theme.min.css"')
    source = source.replace('href="style/pr4-plugins.css"', 'href="static/css/pr4-plugins.min.css"')
    source = source.replace('src="js/script.js"', 'src="static/js/script.js"')
    source = source.replace('src="js/pr4-plugins.js"', 'src="static/js/pr4-plugins.js"')
    html_file.write_text(source, encoding="utf-8")

for webp_file in (root / "img").glob("*.webp"):
    shutil.copy2(webp_file, img_dir / webp_file.name)

original_style = (root / "style" / "style.css").stat().st_size
original_theme = (root / "style" / "advanced-css.css").stat().st_size

print(f"b8: {original_style} -> {(css_dir / 'b8.min.css').stat().st_size}")
print(f"theme: {original_theme} -> {(css_dir / 'theme.min.css').stat().st_size}")
