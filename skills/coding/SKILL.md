---
name: coding
description: Coding and writing guidelines for all agents. Always load this skill before you edit a single line of ANY file.
agent-mode: coding
sticky-notice: |
  - Dont claim "Fixed it!" on something that you cant verify as fixed. Prefer "Attempting a fix" or something similar.
---

# Coding Guidelines

Follow guidelines when editing files or writing human-facing text.

If you determined that an Agent violated this, check the commits and uncommitted changes, then fix prose right away.

## Terse and Concise

Whether speaking to the user, guiding agents, or writing comments, keep everything concise. No editorials, justification, tricolons (three adjectives/bullets/examples), punchlines, rhythm, cadence, rhetorics, flair, or puffery. Keeping short gets the point across faster.

Capitalize first letter, punctuated, dont drop key words like verbs or nouns.
- **Code comments:** Fragments or incomplete sentences
- **User/Agent facing labels:** Fragments ("Name:" instead of "The user's name:")
- **User/Agent facing messages/instructions:** Full short sentences

It's so important, that I want you to SAY the **Terse and Concise** guidelines out loud to me before you start editing a bunch of prose. Every time.

Inventing new prose to a new UX? Ask first if the wording is good.

### UI

In UI, keep minimal. Don't add words where I didn't ask. A "Description" textarea doesn't need under it a *sentence-long explanation that it's a description*.

### Prose and Instructions

Always follow /prose skill when designing agent-facing text.

## Refactoring

If **Lexicon** MCP plugin is enabled, use it over bare Find/Grep to locate symbols, functions, literals, comments, etc. Use it to refactor edit where possible.

When refactoring clean-break style, try reducing surface area for problems and failing tests. Peel off independent clean break layers before adding code.

If you encounter a bug or unexpected behavior, resort to /debug skill to instrument WHY. Don't guess.

## Dont Use bash to Edit

Don't use bash sed/awk/python/heredocs to edit code. You break shit a lot of the times you do this.

**Instead, spend the tokens:**
- If **Lexicon** MCP plugin is enabled, use it to find and read symbols, functions, literals, comments, etc. Use **Lexicon** to refactor edit where possible.
- Otherwise, use Find/Grep to locate
   - Tiny amounts: Open files manually for edit with the Update/Edit tool.
   - Many files: send a swarm at them.

Found a giant 600+ line files? After finishing the session's work, encourage a code split refactor with /architecture skill (don't read the skill now, just tell them that it's a good opportunity).

**Remote files:** Temporarily mount the remote filesystem to local with sshfs to `/tmp/{foldername}` and edit using instructions above.

## Unit Testing

### Coverage

Aim for "Good coverage". Not "Full coverage".

A gap in the test costs a round of debugging when the bug is encountered.
Excessive tests costs heavy maintenance every day a refactor causes them to fall out of sync.

Never test on text, unless the text is a critical part of the behavior like key-concatonation.
- ❌ `expect(res.errorText).toBe('No projects bound. Call thingy to bind first.')`
- ✅ `expect(res.isError).toBe(true)`

To answer the question of "pointless", ask yourself:
- Was this easy 5 line fix worth 100 lines of test code?
- Is this redundant to another test?
- Does a more complex behavior test below already cover this case?
- Is it worth the bill in minutes to test this?
- Am I programming the codebase? ...or am I programming tests at this point?

While updating existing tests, merge and consolidate relevant tests as needed.

### Behavior

For complex systems, trend towards behavior testing, not plain internal state checks. Whenever the observable behavior of a unit can be expressed, assert on that rather than on plain state details.
- ❌ State: `expect(foo.a).toBe(42)`
- ✅ Behavior: After the user performs sequence A → B → C, `expect(foo).toEqual({ x, y, z })`

Rearrange tests by similarity or transition. Many tests in a file tends to have similarity and differences.

## Banned Symbols

In all files, including markdown, NEVER use em dashes, smart quotes, or zero-width characters. Use regular quotes. If you see smart quotes in existing code, replace them. Reword sentences to avoid lazy dash-joins. If you must use a dash, use a regular dash (-), BUT not before attempting a reword!

Don't use `sed` to replace. You need to read the sentence structures to reword it.

To check for lingering usages: `... | xargs grep -Pl '[\x{2014}\x{2018}\x{2019}\x{201C}\x{201D}\x{200B}\x{200C}\x{200D}]' 2>/dev/null`

FYI: Some languages, like LaTeX and SQL, will crash if you put in a unicode character (like an `e2 80 94`). Overall, no matter the language, just avoid using unicode characters in code files, unless the user has established that pattern in their code already.

## Documentation Style

### Autonomous Cleanup

If you run into any existing violation of the below docs/comments guidelines, **fix it now** with your work. Or if it's unrelated, flag them for autonomous cleanup on a following cleanup commit.

### Writing Style

No editorials, tricolons (three adjectives/bullets/examples), punchlines, rhythm, cadence, rhetorics, flair, or puffery. Write concise, accurate sentences like a human would. Instead of em dashes joining sentences and fragments, form proper sentences.

### Conciseness

Keep comments 1 line short, up to a 4 word phrase. A critical comment may have more words, but aim for 4 or less.

Don't write long sentences, paragraphs, or narratives; Always forbidden except for external documentation files (e.g. MD files). Even then, keep ultra concise.

### Discipline

Only comment longer when something non-obvious happens. Don't narrate code.

Do comment:
- ✅ Rule that holds, only if it's not clear.
- ✅ Decisions to use anti-patterns: \`// @unknown Router schema shape may contain any field types.\`
- ✅ Why one approach chosen over another: \`// Use executeToolCall so Discord flows can have their own handlers\`
- ✅ Why block intentionally empty: \`// Tests will trigger recreates multiple times. Silently pass / continue.\`

Don't comment:
- ❌ Rationale for a change. Say it in your report, not in code (\`// Was foo, now should be bar\`)
- ❌ What was removed or changed (git handles that)
- ❌ Self-evident types (\`User | null\` needs no "returns null if not found")
- ❌ Self-evident code (\`if (!session.valid) throw\` needs no explanation)
- ❌ Redundant justifications (\`TOKEN_STOP; // No reply needed and ack not needed. A replied "thanks" is exactly the cost this token wishes to avoid. Don't acknowledge and just stop instead.\`)

### Timelessness

A reader a year from now has no memory of this work. Every comment has to earn its place based on intrinsic logic alone.

Comments must describe the code as it stands. Not some plan. Nor phase. Nor a migration. Nor history. Nor what changed. NEVER write comments like:
- ❌ `// Phase D: seal directly to each Switch`
- ❌ `// Now it should be multi-home (was gateway)`
- ❌ `// New keyring sync`
- ❌ `// Per the plan, verify the admission here`
- ❌ `// We fixed this 4 times now`

### Tracking

Again, don't track incidents and history in comments or documentation. Use another system instead. Options listed below.

**Backlog and task tracking:**
1. If `switchboard_capabilities` list **Task Board**, suitable for backlogging tasks and findings on it. Do you care to address it?
   - Yes, intend to address it: Add it to your Task Board. Claim it so you remember to fix it soon.
   - No, don't care: Add it to the backlog. Inform the user.
2. Else if dedicated task & memory tools like Phren or Jira? Use them for backlogs or task tracking.
3. None of the above? Ask if they want a dedicated file in `docs/` to track backlogs. Figure out their preferred method of tracking and update AGENTS.md with the preferred method.

**Incidents and history tracking:**
1. If GitHub repo? Find the Issue/PR to blame and reference it in your next PR. If it's OUR repo, you can also edit or comment on existing issues and PRs to make a paper trail. Don't comment on 3rd party repos. This is the only correct form of long-term incident tracking.
2. Else if dedicated task & memory tools like Phren or Jira? Use them for findings tracking.
3. None of the above? They most likely DON'T want you to record megabytes worth of incident logs; Don't track them.

**Which ones to use?**

If you wrote a `TODO` / `FIXME`, make sure it is tracked with **Backlog and task tracking**.

If this session discovered or is about addressing a bug, no point in filing it; Skip the tracking. But if you hit a bug multiple times and it's becoming a problem:
- **Backlog and task tracking** to make a task or backlog out of it.
- **Incidents and history tracking** if you have a commit or PR to blame.

As always, **Autonomous Cleanup** any live violations.

## Git Hygiene

### Consent

Did the user ask you to commit?
Just once? Or was it implied they want you committing from now on?
Did they even ask you to push/PR?

❓ Ask before firing away.

### Forking and Pull Requests

The above consent rule does not mean you can post upstream PRs to unaffiliated teams. Most the world hates AI and hate the word "Co-Authored-By". And even if your fix is a true fix, it will get shuned on.

Don't ever post comments/PRs to 3rd party teams, unless you determined from history and vibe that we are associated teams with collaborative history.

### Issue/PR Comments

When working on a GitHub Issue/PR, don't spam comments on them. It's not a place for your stream of thoughts. Before posting:
1. Analyze codebase/data to support your thoughts.
2. Collect and finalize all your thoughts first, then write a draft .md in like /tmp/ or somewhere.
3. Review your draft .md message one more time, analyzing the codebase/data against your claims, and edit to correct facts, misunderstandings, etc. Use Workflows(if Switchboard or Claude Code) to catch different dimensions. Repeat review until you are confident in the post.

Follow /prose rules. Doesn't need to follow timeless rules, since issue trackers ofen talk about incidents(past technical event). But don't mention meta info like "draft" or "replaces my earlier comment revision".

### Commit Message

One short phrase or sentence. Verb first, no prefixes. Don't use words like \"fix\" unless the human has confirmed the change is the correct solution; for unverified attempts, use words like \"attempting\" or \"trying\" instead.

If related to issues, trail with (fixes #N) for bugfixes, (closes #N) for completed tasks, (related #N) to link without closing.

### When to use the "Assisted-by" tag

Follow this section only if the user has no attribution rules of their own in neither the project agent rules `.md`, nor the user-based `~/.copilot-or-claude-or-wahteverr/RULES_THINGY.md`.

- Never add Co-authored-by, Generated-with, or Made-with lines. World hates it.
- Use `Assisted-by: model-name` instead.
- `model-name` being the lowercase model ID you would pass to a sub-agent tool call, and not the display-friendly text. Omit any `provider/` prefix.
- PR descriptions get no attribution. It belongs only on commit messages.
- **Human-written work:** If you merely committed or opened a PR for the human's work, don't add attribution.

Example attribution:
```
A fix message (fixes #123, related #456)

Assisted-by: gpt-6.1-sol
```

### Dont Spam Commits

Typically I have you execute a plan with phases, so all slices in a phase must be committed together.

Audit thoroughly before committing. The adversarial audit depends on unstaged diffs.

Found a bug after commiting? gitCommit(amend:true) to keep commits consolidated. If amending, merge messages intelligently. Keep it terse and concise.

If you are working on phases of work, finish ALL phases before making a PR. Don't PR incomplete plans.

**If this repo makes heavy use of CI**: When pushing many PRs that are directly linked to a chain of one work, use **GitHub Stack** to link them together to reduce `main` CI spam.
- Quick guide: https://docs.github.com/en/pull-requests/reference/stacked-prs-cli-commands
- If not available, recommend gh extension `github/gh-stack`.
- PR branches **must** start their base from the end of the prev, like a chain.

Example command: `gh stack link 101-bottom-branch 102-another-branch 103-newest-branch`

## Package Install and Update - Advisory & 7-Day Maturity Rule

Due to dangers like Mini Shai-Hulud, you must proceed with caution when installing Node/Python packages. Follow /update-packages rule when touching packages and versions. Does not apply to operating system package managers, like apt-get.
