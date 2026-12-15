# builds data/caps.json: English caption groups timed by distributing each line's speech time over its spoken Hindi chunks (weight = Devanagari letters)
import json,re
meta=json.load(open('data/meta.json'))['lines']
G=[
[("Ever NOTICED?","क्या तुमने कभी ध्यान दिया"),("Someone else tickles...","कोई और गुदगुदाए, तो"),("you LAUGH!","हँसी छूट जाती है!"),("But do it YOURSELF?","पर खुद करो, तो?"),("NOTHING?!","कुछ भी नहीं?!")],
[("Your HAND is fine!","अरे! तुम्हारा हाथ ख़राब नहीं है!"),("Actually... your BRAIN","असल में... तुम्हारा दिमाग़..."),("knows it ALL first!","सब पहले ही बता देता है!")],
[("Meet the CEREBELLUM!","नमस्ते... मैं हूँ अनुमस्तिष्क!"),("My job? PREDICT!","मेरा काम? अनुमान लगाना!"),("And SPOIL the fun.","और मज़ा बिगाड़ना।")],
[("Part ONE!","पहली बात!"),("You reach out...","जैसे ही तुम हाथ बढ़ाते हो..."),("it PREDICTS first","वो पहले ही अनुमान लगा लेता है,"),("how it will FEEL!","कि छूने पर कैसा लगेगा!")],
[("And then...","और फिर..."),("it MUTES the feeling!","उस एहसास को... दबा देता है!"),("No surprise.","न कोई चौंकना।"),("No TICKLE.","न कोई गुदगुदी।")],
[("Someone ELSE touches?!","अरे! कोई और छू रहा है?!"),("I never saw it coming!","मुझे तो पता ही नहीं था!"),("WHOSE hand?!","ये किसका हाथ?!"),("TICKLE... ON!!","गुदगुदी... चालू!!")],
[("The real TRICK...","अब असली चाल..."),("A robot touches you","एक रोबोट जो तुम्हारी हरकत के बाद"),("after a small DELAY.","ज़रा रुककर छूता है।"),("Result?","नतीजा?"),("TICKLE is BACK!!","गुदगुदी वापस आ गई!!")],
[("A tiny DELAY!","थोड़ी सी देरी!"),("Prediction and touch","अनुमान और छुअन का मेल बिगड़ा..."),("don't match... brain thinks:","दिमाग़ इसे किसी और की"),("SOMEONE ELSE!","छुअन मान लेता है।")],
[("Why can't you tickle YOURSELF?","तो खुद को क्यों नहीं हँसा सकते?"),("Your brain","क्योंकि तुम्हारे दिमाग़ को"),("ALREADY KNOWS!","पहले ही पता है!"),("The biggest SPOILER","सबसे बड़ा खेल बिगाड़ने वाला..."),("is INSIDE you.","तुम्हारे अंदर बैठा है।")],
]
w=lambda s:len(re.findall(r'[ऀ-ॿ]',s))
caps=[]
for li,groups in enumerate(G):
    spans=meta[li]['ph']; tot=sum(b-a for a,b in spans); ws=[w(h) for _,h in groups]; W=sum(ws); cum=0; bounds=[]
    def at(f):
        x=f*tot
        for a,b in spans:
            if x<=b-a: return a+x
            x-=b-a
        return spans[-1][1]
    for (en,h),wi in zip(groups,ws):
        s=at(cum/W); cum+=wi; e=at(cum/W); caps.append([round(s,2),round(e,2),en])
# make captions contiguous where gap < .35
for i in range(len(caps)-1):
    if 0<caps[i+1][0]-caps[i][1]<.35: caps[i][1]=caps[i+1][0]-.02
json.dump(caps,open('data/caps.json','w'),ensure_ascii=False)
for c in caps: print(c)
