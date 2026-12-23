# NotebookLM sources guard

Lesson sources for NotebookLM (now called Gemini Notebook) live in the private project folder `claude-club-lessons/`, not in this repo, because this repo is public and the sources hold course and workshop content.

This folder keeps only the guard that every source set must pass before it is loaded:

```
python3 notebooklm/check_sources.py <claude-club-lessons folder>
```

It checks that every source is listed in `SOURCES.md`, has a header, is under 500,000 words, that no notebook passes 50 sources, and that nothing looks like a token, key, email address or phone number.

`check_master_list.py` guards `MASTER-LIST.md`, the one list of every recorded call. It fails if a call transcript in the folder is not on the list, is listed twice, or if a row points to a file or heading that does not exist:

```
python3 notebooklm/check_master_list.py <claude-club-lessons folder>
```
