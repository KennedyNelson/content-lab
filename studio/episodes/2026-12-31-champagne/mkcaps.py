import json
M=json.load(open('data/meta.json'))['lines']
L=[
 (["इस बारे में","कोई बात ही नहीं करता","नए साल की शैम्पेन","इतनी जल्दी क्यों चढ़ती है","बाक़ी पेय से"],["Nobody…","talks about THIS…","New Year's CHAMPAGNE…","why does it hit so FAST","vs other drinks?!"]),
 (["अरे अरे","मुझे दोष मत दो","मैं तो बस एक बुलबुला हूँ","मैं नशा थोड़ी हूँ","बदनाम कर दिया"],["HEY HEY!","Don't blame ME!","I'm just a BUBBLE…","I'm not the buzz!","You ruined my name…"]),
 (["सुनो","ये नशे की बात नहीं है","ये रफ़्तार की बात है","वही पेय वही मात्रा","बस रास्ता बहुत छोटा हो जाता है"],["Listen…","It's NOT about strength!","It's about SPEED!","Same drink, same amount…","just a MUCH shorter route!"]),
 (["सुराग नंबर एक","शराब ख़ून में कहाँ से जाती है पता है","ज़्यादातर छोटी आँत से","पेट तो बस एक धीमी सड़क है"],["Clue #1","Where does it enter the blood?","Mostly the SMALL INTESTINE!","The stomach? A SLOW road."]),
 (["सुराग नंबर दो","पेट और आँत के बीच एक छोटा सा दरवाज़ा होता है","वैज्ञानिकों का अनुमान है","कि बुलबुले उसे जल्दी खुलवा देते हैं"],["Clue #2","A tiny DOOR between stomach and gut…","Scientists suspect…","bubbles open it EARLIER!"]),
 (["हटो हटो हटो","मैं आगे जा रहा हूँ","और सबको अंदर धकेल दिया","सॉरी जल्दी थी","बाय"],["MOVE! MOVE!","I'm going first…","and PUSHED everyone in!","Sorry, in a hurry!","Bye!"]),
 (["एक अध्ययन में बारह लोग थे","सबने एक जितनी मात्रा पी","पर बुलबुले वाली शैम्पेन में स्तर ज़्यादा निकला","बुलबुले निकाल दो तो कम"],["One study: 12 PEOPLE…","same amount for everyone…","BUBBLY champagne gave HIGHER levels!","Remove the bubbles: lower."]),
 (["पर ईमानदारी से कहूँ","अध्ययन छोटा था","और असर भी बस थोड़ी देर का","फिर सब बराबर"],["But honestly…","it was a SMALL study!","and the effect is SHORT-lived…","then it evens out."]),
 (["बुलबुले नशा नहीं बढ़ाते","बस उसे जल्दी पहुँचा देते हैं","तो आज रात","धीरे धीरे चुस्की में"],["Bubbles don't add strength…","they just DELIVER it faster!","So tonight…","sip SLOWLY."]),
]
out=[]
for i,(hi,en) in enumerate(L):
    m=M[i]; s,e=m['start'],m['end']; w=[len(h)+4 for h in hi]; tot=sum(w); b=[s]
    for x in w: b.append(b[-1]+(e-s)*x/tot)
    pauses=[(m['ph'][k][1]+m['ph'][k+1][0])/2 for k in range(len(m['ph'])-1)]
    for k in range(1,len(b)-1):
        near=min(pauses,key=lambda p:abs(p-b[k])) if pauses else b[k]
        if abs(near-b[k])<.45: b[k]=near
    for k,tx in enumerate(en): out.append([round(b[k]+(0 if k else -.02),2),round(b[k+1]-.04,2),tx])
json.dump(out,open('data/caps.json','w'),ensure_ascii=False); print(len(out))
