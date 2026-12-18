# English caption groups hand-timed on measured word times (words_sherpa on the mix). Uppercase words = the only highlighted key words.
import json
G=[("Here's the hard truth",1.16,2.1),("about history...",2.1,2.6),("Oxford University",2.6,3.78),("is OLDER",3.84,4.6),("than the Aztec EMPIRE",4.6,6.0),
("WHAT?!",6.8,7.2),("No way...",7.24,7.66),("Teaching was already",7.68,8.3),("happening in Oxford",8.3,9.12),("in 1096!",9.12,10.0),
("Meanwhile, the Aztec capital",10.24,11.74),("Tenochtitlan",11.74,12.62),("didn't EXIST",12.64,13.4),("until 1325!",13.44,15.0),
("Do the maths...",15.36,16.34),("229 YEARS!",16.36,18.1),("Oxford was already teaching",18.24,19.5),("before their city",19.5,20.1),("even EXISTED",20.1,20.96),
("And then...",21.4,21.9),("1521!",21.92,22.8),("The Spanish captured the city",22.8,24.0),("LESS than 100 YEARS",24.04,24.94),("after the empire began",24.96,25.9),
("Empires rise...",26.04,27.26),("and fall.",27.28,27.9),("But Oxford?",27.96,28.95),("STILL TEACHING.",29.0,30.4)]
json.dump([[a,b,t] for t,a,b in G],open('data/caps.json','w')); print(len(G))
