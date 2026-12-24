# The repoplone tool that reads repository.toml. It is pinned to the 2.x
# line the repository's specification 2 needs; the Makefiles include this file.
REPOPLONE ?= uvx --prerelease=allow --from "repoplone>=2.0.0a5" repoplone
