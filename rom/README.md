# Local ROM input

Place your own unmodified, big-endian US Super Mario 64 ROM directly in this
directory. Its filename is arbitrary. The [web build](../web/README.md) reads
the first regular file matching the US entry in the
[port's ROM checker](../src/pc/rom_checker.cpp) and [sm64.us.sha1](../sm64.us.sha1).
Renaming a file does not change its byte order.

Git ignores every other file in this directory. Leave this guide in place
and keep your ROM local.
