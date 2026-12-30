#!/bin/bash

cd /home/user || exit 1
exec npx next dev --turbopack
