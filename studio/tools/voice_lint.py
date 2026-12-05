#!/usr/bin/env python3
# Fails if any line text contains laugh tags (owner rule 2026-12-05). usage: python3 voice_lint.py episodes/<ep>/lines.json
import json,re,sys
bad=0
for i,l in enumerate(json.load(open(sys.argv[1])),1):
    if re.search(r'\[(chuckle|laugh|giggle)\]|हा हा|हीही',l[1],re.I): print('LAUGH TAG in line',i,l[1][:60]); bad=1
sys.exit(bad)
