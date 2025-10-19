# Reverse shell projet EH

Ce repo contient les codes shell pour Ubuntu Desktop qui lancent un reverse shell persistant sur la machine victime.

## !!!! IMPORTANT !!!!

### IL FAUT MODIFIER *"<attacker_ip>"* DANS LES FICHIERS POUR QUE CE SOIT L'ADRESSE DE VOTRE MACHINE HÔTE

## Fichiers
* **nc_client.sh** => contient le code qui effectue la connexion sur la machine victime via netcat. Il ne s'arrête jamais (sauf par controle-c).
* **nc_host.sh** => contient le code qui reçoit la connexion sur la machine hôte. Il ne s'arrête jamais (sauf par controle-c).
* **reverse.sh** => contient le code qui écrit le fichier *nc_client.sh* et l'enregistre auprès du service crontab pour qu'il se lance au démarrage de la machine cible.
* **script.js** => contient un exemple d'éxécution de *reverse_sh* via un code javascript.

## Procédure

L'attaquant lance **nc_host.sh** sur sa machine.

La victime lance le code **reverse.sh** ou **script.js** d'une façon au d'une autre (phishing ou injection pdf par exemple).

Normalement, la victime a juste besoin de s'être log normalement, sans être root.
Si jamais il fallait avoir un shell root, alors il faudrait forcer la victime à exécuter ces codes en root.