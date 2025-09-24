How to start the app
1. starter le process "start" du packages.json
2. starter le process serve du grunt file


La db est en mongoDB, utilisé l2m-dev qui se trouve sur app01 car utilise une old version de mongodb qui est pu installable


Le serveur pour print les étiquette est installer sur le poste du client.

Pour l'installer, voir le readme dans le dossier "zebraPrinter".

Pour le dossier scripts, les cron sont lancer a partie du user l2m de la vm

Pour mettre en prod, il faut lancer le process build du GruntFile

Les fichier vont se trouvé dans le dossier dist

Les scripts sont dans les cronjob de root
