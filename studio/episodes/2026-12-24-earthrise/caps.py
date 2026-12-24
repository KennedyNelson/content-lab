# English caption groups on measured word times (data/mix.words.json via tools/words_sherpa.py). UPPERCASE 3+ letters / digits = amber key words (kept to 1-2 per line).
import json
G=[(1.25,2.78,"NOBODY talks about this…"),(2.78,4.45,"One of the most famous photos"),(4.45,5.45,"ever taken…"),(5.45,7.3,"was NOT on the SCHEDULE!"),
(7.74,9.25,"Christmas Eve, 1968"),(9.25,10.85,"Apollo 8, circling the Moon…"),(10.88,12.8,"Astronaut Bill Anders has just ONE job:"),(12.8,14.0,"Photograph the MOON!"),
(14.0,14.72,"Then… oh my GOD!"),(14.72,15.66,"Look at that picture over there!"),(15.66,16.48,"The EARTH coming up over the Moon!"),
(16.75,18.1,"HEY! hey, hey, hey!"),(18.1,19.35,"Don't take THAT!"),(19.4,20.4,"It's not SCHEDULED."),
(21.05,22.3,"NASA's plan? NOTHING"),(22.3,23.35,"about photographing Earth!"),(23.4,24.02,"But Anders…"),(24.05,25.2,"shot it ANYWAY!"),
(25.7,27.2,"They came to study the MOON…"),(27.2,28.5,"and ended up giving us"),(28.5,29.69,"a picture of HOME.")]
json.dump(G,open('data/caps.json','w'),ensure_ascii=False); print(len(G))
