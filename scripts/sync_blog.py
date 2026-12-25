"""Fetch public Naver RSS and atomically keep exactly the latest six posts."""

import datetime as dt
import html
import json
import os
import re
import tempfile
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

RSS = 'https://rss.blog.naver.com/aibuddy3529.xml'
OUTPUT = Path(__file__).resolve().parents[1] / 'data' / 'blog-posts.json'
KST = dt.timezone(dt.timedelta(hours=9))


class PlainText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.hidden = 0

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style'):
            self.hidden += 1
        elif tag in ('br', 'p', 'div', 'li', 'section', 'h1', 'h2', 'h3'):
            self.parts.append(' ')

    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.hidden = max(0, self.hidden - 1)
        elif tag in ('p', 'div', 'li', 'section', 'h1', 'h2', 'h3'):
            self.parts.append(' ')

    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)


def clean(value):
    parser = PlainText()
    parser.feed(html.unescape(value or ''))
    parser.close()
    return re.sub(r'\s+', ' ', ''.join(parser.parts)).strip()


def parse_feed(xml):
    if b'<!DOCTYPE' in xml.upper() or b'<!ENTITY' in xml.upper():
        raise ValueError('Unexpected XML declarations')
    root = ET.fromstring(xml)
    posts = []
    for item in root.findall('./channel/item'):
        title = clean(item.findtext('title'))
        summary = clean(item.findtext('description'))
        link = (item.findtext('link') or '').strip()
        parts = urlsplit(link)
        if (parts.scheme != 'https' or parts.netloc != 'blog.naver.com'
                or not re.fullmatch(r'/aibuddy3529/\d+', parts.path)):
            raise ValueError('Unexpected post URL')
        date = parsedate_to_datetime(item.findtext('pubDate'))
        if not title or date.tzinfo is None:
            raise ValueError('Missing post title or timezone')
        posts.append((date, {'title': title, 'date': date.astimezone(KST).date().isoformat(),
                             'summary': summary[:500], 'url': 'https://blog.naver.com' + parts.path}))
    unique = {}
    for date, post in sorted(posts, key=lambda entry: entry[0], reverse=True):
        unique.setdefault(post['url'], post)
    latest = list(unique.values())[:6]
    if len(latest) != 6:
        raise ValueError('Feed must contain at least six distinct posts; retaining previous data')
    return latest


def main():
    request = urllib.request.Request(RSS, headers={'User-Agent': 'KimJuYeonOfficialSiteRSS/1.0'})
    with urllib.request.urlopen(request, timeout=30) as response:
        xml = response.read(4_000_001)
    if len(xml) > 4_000_000:
        raise ValueError('Feed too large')
    posts = parse_feed(xml)
    payload = json.dumps(posts, ensure_ascii=False, indent=2) + '\n'
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    if OUTPUT.exists() and OUTPUT.read_text(encoding='utf-8') == payload:
        print('No changes; six posts retained.')
        return
    with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', dir=OUTPUT.parent, delete=False) as temp:
        temp.write(payload)
        temp_path = temp.name
    os.replace(temp_path, OUTPUT)
    print('Updated six posts:')
    for post in posts:
        print(post['date'], post['title'])


if __name__ == '__main__':
    main()

