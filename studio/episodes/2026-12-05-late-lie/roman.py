import json,re
M={'अबे':'Abe','कहाँ':'kahaan','है':'hai','तू?':'tu?','एक':'EK','घंटा':'GHANTA','हो':'ho','गया':'gaya','यार!':'yaar!','अरे...':'Arey...','बस':'bas','भाई!':'bhai!','निकल':'nikal','गया,':'gaya,','दो':'DO','मिनट':'MINUTE','में':'mein','पहुँच':'pahunch','रहा':'raha','हूँ!':'hoon!','अच्छा?':'Accha?','हम्म...':'Hmm...','अभी':'abhi','पहुँचा?':'pahuncha?','अरे':'Arey','यार...':'yaar...','ट्रैफ़िक':'traffic','हूँ':'hoon','भाई,':'bhai,','बहुत':'bahut','जाम':'jaam','भाई,':'bhai,','भाई,':'bhai,','मैं':'main','तेरे':'tere','घर':'ghar','के':'ke','नीचे':'NEECHE','खड़ा':'khada','हूँ।':'hoon.','कौन':'Kaun','सा':'sa','घर?':'ghar?','साले,':'Saale,','रज़ाई':'RAJAAI','हटा':'hata','और':'aur','खिड़की':'khidki','से':'se','देख!':'dekh!'}
w=json.load(open('data/words.json'));o=[]
for x in w:
    t=re.sub(r'</?[a-z-]+>','',x['w']).strip()
    if not t or re.fullmatch(r'\[.*\]|\.+',t): continue
    x['w']=M.get(t,t); assert not re.search('[ऀ-ॿ]',x['w']),t; o.append(x)
json.dump(o,open('data/words.json','w'),ensure_ascii=False);print(len(o))
