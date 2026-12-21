# English caption groups placed on the measured phrase times of the assembled audio (data/asm.log; checked per phrase with tools/stt_hi.py). UPPERCASE = highlighted key words.
import json
G=[(0.02,1.02,"Nobody talks"),(1.05,2.3,"about this…"),(3.22,4.05,"COLD hits…"),(4.07,5.4,"and it's the LOO again?!"),
(5.66,6.2,"Weak bladder?"),(6.22,7.0,"NOT at all!"),(7.08,7.52,"Silly,"),(7.55,8.66,"your body saves HEAT!"),
(8.72,9.8,"First: cold hits,"),(9.82,10.45,"vessels SQUEEZE."),(10.5,11.4,"Blood leaves your skin!"),(11.43,12.3,"Going where? INSIDE."),
(12.8,13.25,"Inside?!"),(13.28,13.98,"All of it?"),(14.02,15.17,"It must be a CROWD!"),
(15.2,15.75,"Exactly!"),(15.78,16.62,"PRESSURE goes up."),(16.65,17.4,"Your kidneys panic:"),(17.45,18.78,"\"Oh no, too much water!"),(18.8,19.27,"DUMP it!\""),
(20.03,20.62,"And listen…"),(20.65,21.85,"the SAVE-WATER signal?"),(21.88,22.52,"It can also"),(22.55,23.5,"go QUIET."),(23.53,24.33,"DOUBLE hit!"),
(24.36,24.85,"Listen!"),(24.88,25.95,"There's no EXTRA water."),(26.45,27.6,"Just less ROOM!"),(27.65,28.2,"Fooled!"),(28.22,29.03,"Totally FOOLED!"),
(29.06,29.5,"Aha!"),(29.52,30.78,"Then I'll STOP drinking water!"),(30.82,31.38,"Completely!"),(31.4,31.95,"Problem solved."),
(31.97,32.9,"Hey, WAIT!"),(33.15,34.28,"Cold dulls your THIRST,"),(34.3,36.0,"but you STILL need water!"),
(36.6,38.0,"If it BURNS, or there's blood,"),(38.02,39.7,"or won't stop once you're WARM:"),(39.73,40.52,"see a DOCTOR!"),(40.57,41.04,"Got it?"),
(41.1,42.85,"So leaving my quilt again and again…"),(42.9,43.85,"isn't WEAKNESS?!"),(44.4,45.38,"My body is just"),(45.42,46.59,"SMART!")]
json.dump(G,open('data/caps.json','w'),ensure_ascii=False); print(len(G))
